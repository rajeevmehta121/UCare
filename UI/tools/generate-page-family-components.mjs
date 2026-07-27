import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const appRoot = join(root, '..', 'src', 'app');
const specsText = readFileSync(join(appRoot, 'features', 'screens', 'screen-specs.ts'), 'utf8');
const outRoot = join(appRoot, 'features', 'page-families');

rmSync(outRoot, { recursive: true, force: true });

const specs = [];
const blocks = specsText.matchAll(/\{\s*screenId: '([^']+)'([\s\S]*?)volumeTarget: '[^']+',\s*\}/g);
for (const match of blocks) {
  const [, screenId, body] = match;
  const read = (name) => body.match(new RegExp(`${name}: '([^']+)'`))?.[1] ?? '';
  const readArray = (name) => {
    const arrayText = body.match(new RegExp(`${name}: \\[([\\s\\S]*?)\\]`))?.[1] ?? '';
    return [...arrayText.matchAll(/'([^']+)'/g)].map((item) => item[1]);
  };
  specs.push({
    screenId,
    primaryPermission: read('primaryPermission'),
    mobileMode: read('mobileMode'),
    uiPass: read('uiPass'),
    validationPass: read('validationPass'),
    securityPass: read('securityPass'),
    recoveryPass: read('recoveryPass'),
    pageFamilies: readArray('pageFamilies'),
    componentFamilies: readArray('componentFamilies'),
  });
}

const escapeText = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const className = (screenId, item, suffix) => `${pascal(screenId)}${pascal(item)}${suffix}`;
const pascal = (value) => value.split(/[^a-z0-9]+/i).filter(Boolean).map((part) => `${part[0].toUpperCase()}${part.slice(1)}`).join('');

const exports = [];
for (const spec of specs) {
  for (const [index, page] of spec.pageFamilies.entries()) {
    const pageSlug = slug(page);
    const selector = `cp-${spec.screenId}-${pageSlug}-page`;
    const componentName = className(spec.screenId, page, 'PageFamilyComponent');
    const dir = join(outRoot, spec.screenId);
    const file = join(dir, `${pageSlug}-page.component.ts`);
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, `import { Component } from '@angular/core';

@Component({
  selector: '${selector}',
  template: \`
    <section class="page-family-component" data-screen="${spec.screenId}" data-page="${pageSlug}">
      <header>
        <b>${escapeText(page)}</b>
        <span>${spec.primaryPermission} · ${spec.mobileMode}</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: ${escapeText(spec.uiPass)}</span>
        <span>Validation: ${escapeText(spec.validationPass)}</span>
        <span>Security: ${escapeText(spec.securityPass)}</span>
        <span>Recovery: ${escapeText(spec.recoveryPass)}</span>
      </div>
      <button type="button">Open ${escapeText(page)} Workspace</button>
    </section>
  \`,
})
export class ${componentName} {
  readonly screenId = '${spec.screenId}';
  readonly pageFamily = '${page.replaceAll("'", "\\'")}';
  readonly sortOrder = ${index + 1};
}
`);
    exports.push(`export { ${componentName} } from './${spec.screenId}/${pageSlug}-page.component';`);
  }
  for (const [index, family] of spec.componentFamilies.entries()) {
    const familySlug = slug(family);
    const selector = `cp-${spec.screenId}-${familySlug}-widget`;
    const componentName = className(spec.screenId, family, 'ComponentFamilyWidget');
    const dir = join(outRoot, spec.screenId);
    const file = join(dir, `${familySlug}-widget.component.ts`);
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, `import { Component } from '@angular/core';

@Component({
  selector: '${selector}',
  template: \`
    <section class="component-family-widget" data-screen="${spec.screenId}" data-component="${familySlug}">
      <header>
        <b>${escapeText(family)}</b>
        <span>${spec.primaryPermission}</span>
      </header>
      <div>
        <span>Validation: ${escapeText(spec.validationPass)}</span>
        <span>Security: ${escapeText(spec.securityPass)}</span>
      </div>
      <button type="button">Review ${escapeText(family)}</button>
    </section>
  \`,
})
export class ${componentName} {
  readonly screenId = '${spec.screenId}';
  readonly componentFamily = '${family.replaceAll("'", "\\'")}';
  readonly sortOrder = ${index + 1};
}
`);
    exports.push(`export { ${componentName} } from './${spec.screenId}/${familySlug}-widget.component';`);
  }
}

writeFileSync(join(outRoot, 'page-family-components.generated.ts'), `${exports.join('\n')}\n`);
console.log(`Generated ${exports.length} governed page and component-family Angular components.`);
