# Figma MCP Server Setup Guide

## 📋 Ինչ է MCP Server-ը?

MCP (Model Context Protocol) Server-ը թույլ է տալիս Cursor AI-ին ուղղակիորեն կապվել Figma-ի հետ և ստանալ դիզայնի մանրամասները (գույներ, spacing, fonts, components):

**Figma-ն ունի պաշտոնական MCP Server support!** 🎉

## 🔧 Կարգավորում Cursor-ում

### Պահանջներ

- ✅ Figma Dev կամ Full seat (Professional/Organization plan)
- ✅ Figma Desktop app (Desktop MCP-ի համար) կամ Remote MCP
- ✅ Cursor IDE

### Տարբերակ 1: Remote MCP Server (Առաջարկվող) 🌐

Remote MCP-ը աշխատում է ինտերնետում և ավելի հեշտ է կարգավորել:

#### Քայլ 1: Figma-ում Dev Mode-ում

1. **Figma-ում բացեք ձեր դիզայնը**
2. **Միացրեք Dev Mode:** `Shift + D` կամ սեղմեք "Dev Mode" button-ը
3. **Inspector panel-ում գտեք "Set up an MCP client"** բաժինը
4. **Copy-եք MCP URL-ը:** `https://mcp.figma.com/mcp`

#### Քայլ 2: Cursor-ում կարգավորում

1. **Cursor-ում բացեք Settings:**
   - `Ctrl + ,` (Windows) կամ `Cmd + ,` (Mac)
   - Կամ `File → Preferences → Settings`

2. **Փնտրեք "MCP" կամ "Model Context Protocol"**

3. **Add Custom MCP Server:**
   - Server Name: `Figma Remote`
   - Server URL: `https://mcp.figma.com/mcp`
   - Connect

4. **Authenticate:**
   - Cursor-ը կբացի browser window
   - Մուտք գործեք Figma account-ով
   - Թույլտվություն տվեք Cursor-ին մուտք գործելու

### Տարբերակ 2: Desktop MCP Server (Local) 💻

Desktop MCP-ը աշխատում է տեղական և ավելի արագ է:

#### Քայլ 1: Figma Desktop App-ում

1. **Բացեք Figma Desktop app-ը** (ոչ browser-ում)
2. **Միացրեք Dev Mode:** `Shift + D`
3. **Enable Desktop MCP Server:**
   - Dev Mode-ում գտեք "Enable desktop MCP server" option
   - Միացրեք toggle-ը
   - Copy-եք local URL-ը: `http://127.0.0.1:3845/mcp`

#### Քայլ 2: Cursor-ում կարգավորում

1. **Cursor Settings → MCP**
2. **Add Custom MCP Server:**
   - Server Name: `Figma Desktop`
   - Server URL: `http://127.0.0.1:3845/mcp`
   - Connect

### Քայլ 3: Figma File Link-ի օգտագործում

1. **Figma-ում ընտրեք frame/component-ը**, որը ցանկանում եք export-ել
2. **Copy link to selection:**
   - Right click → "Copy link to selection"
   - Կամ `Cmd/Ctrl + L`
3. **Link-ը ուղարկեք ինձ**, և ես կարող եմ օգտագործել MCP-ն դիզայնը ստանալու համար

**Ձեր link-ի օրինակ:**
```
https://www.figma.com/design/L7ZDCsigcJddW2vsz3YHzj/borbor?node-id=82-853
```

- **File Key:** `L7ZDCsigcJddW2vsz3YHzj` 
- **Node ID:** `82-853`

## 🚀 Օգտագործում

### MCP Server-ի հետ աշխատելուց հետո

Երբ MCP server-ը կարգավորված է, ես կարող եմ:

1. **Ստանալ դիզայնի մանրամասները:**
   - Գույներ (hex, rgb, CSS variables)
   - Typography (fonts, sizes, weights, line-heights)
   - Spacing (padding, margin, gap values)
   - Components structure և properties
   - Layout information (flexbox, grid)
   - Border radius, shadows, effects

2. **Export-ել assets:**
   - Images (PNG, JPG)
   - Icons (SVG)
   - Components as code

3. **Ստանալ design tokens:**
   - Colors palette (CSS variables, Tailwind config)
   - Typography scale
   - Spacing scale
   - Component styles

### Օրինակ Prompts Cursor-ում

MCP-ն ակտիվացնելուց հետո, կարող եք գրել ինձ:

```
"Extract all colors and typography from this Figma frame: [link]"
```

```
"Get the spacing values and component structure from node-id 82-853"
```

```
"Export design tokens (colors, fonts, spacing) from this Figma design"
```

```
"Show me the CSS/Tailwind classes for the button component in this frame"
```

## 📝 Configuration Examples

### Remote MCP Server (Cursor Settings UI)

Cursor-ում Settings → MCP → Add Server:
- **Name:** `Figma Remote`
- **URL:** `https://mcp.figma.com/mcp`
- **Type:** Remote/HTTP

### Desktop MCP Server (Cursor Settings UI)

Cursor-ում Settings → MCP → Add Server:
- **Name:** `Figma Desktop`
- **URL:** `http://127.0.0.1:3845/mcp`
- **Type:** Local/HTTP

**Նշում:** Desktop MCP-ի համար Figma Desktop app-ը պետք է բաց լինի և Dev Mode-ում MCP server-ը enabled լինի:

## 🔍 Alternative: Figma API-ի ուղղակի օգտագործում

Եթե MCP server-ը չի աշխատում, կարող եք ստեղծել script, որը կօգտագործի Figma REST API-ն:

### Figma Access Token ստանալ

1. **Figma → Settings → Account**
2. **Personal Access Tokens → Create new token**
3. **Copy token-ը**

### Script-ի օրինակ

```typescript
// scripts/figma-export.ts
const FIGMA_TOKEN = process.env.FIGMA_ACCESS_TOKEN;
const FILE_KEY = 'L7ZDCsigcJddW2vsz3YHzj';
const NODE_ID = '82-853';

async function getFigmaDesign() {
  const response = await fetch(
    `https://api.figma.com/v1/files/${FILE_KEY}/nodes?ids=${NODE_ID}`,
    {
      headers: {
        'X-Figma-Token': FIGMA_TOKEN || '',
      },
    }
  );

  const data = await response.json();
  return data;
}

// Export design tokens
async function exportDesignTokens() {
  const design = await getFigmaDesign();
  // Process colors, typography, spacing
  // Export as Tailwind config or CSS variables
}
```

**Նշում:** Figma API-ն ունի rate limits (2000 requests/hour personal tokens-ի համար)

## ⚠️ Նշումներ

1. **Figma Plan Requirements:**
   - Remote MCP: Պահանջում է Figma Dev կամ Full seat
   - Desktop MCP: Աշխատում է ցանկացած plan-ի հետ, բայց պահանջում է Desktop app

2. **Security:**
   - Remote MCP-ն օգտագործում է OAuth authentication (անվտանգ)
   - Desktop MCP-ն աշխատում է localhost-ում (անվտանգ)
   - Երբեք չcommit-եք tokens-ները Git-ում

3. **Figma API Limits (եթե օգտագործում եք API-ն):**
   - Personal tokens: 2000 requests/hour
   - Team/Organization tokens: ավելի բարձր limits

4. **MCP Server Status:**
   - ✅ Figma-ն ունի պաշտոնական MCP server support
   - ✅ Remote MCP: `https://mcp.figma.com/mcp`
   - ✅ Desktop MCP: `http://127.0.0.1:3845/mcp` (local)

## 🎯 Հաջորդ Քայլեր

1. **Միացրեք Figma Dev Mode** (`Shift + D`)
2. **Ընտրեք Remote կամ Desktop MCP server**
3. **Կարգավորեք MCP server-ը Cursor-ում** (Settings → MCP)
4. **Authenticate** (Remote MCP-ի համար)
5. **Ուղարկեք ինձ Figma link-ը**, և ես կփորձեմ օգտագործել MCP-ն դիզայնը ստանալու համար

### Ձեր Figma Link-ը

```
https://www.figma.com/design/L7ZDCsigcJddW2vsz3YHzj/borbor?node-id=82-853
```

**Երբ MCP-ն կարգավորված է, կարող եք գրել:**
```
"Use Figma MCP to extract design tokens from this link: [your-figma-link]"
```

## 📚 Հղումներ

- [Figma MCP Server Guide](https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server)
- [Figma Remote MCP Setup](https://help.figma.com/hc/en-us/articles/35281350665623-Figma-MCP-collection-How-to-set-up-the-Figma-remote-MCP-server)
- [Figma Desktop MCP Setup](https://help.figma.com/hc/en-us/articles/35281186390679-Figma-MCP-collection-How-to-setup-the-Figma-desktop-MCP-server)
- [Figma API Documentation](https://www.figma.com/developers/api)
- [MCP Protocol Documentation](https://modelcontextprotocol.io/)

---

## 🚀 Արագ Սկիզբ

1. **Figma-ում:** `Shift + D` → Dev Mode
2. **Inspector panel-ում:** "Set up an MCP client" → Copy URL
3. **Cursor-ում:** Settings → MCP → Add Server → Paste URL
4. **Authenticate** (Remote-ի համար)
5. **Ուղարկեք ինձ link-ը**, և ես կսկսեմ աշխատել դիզայնի հետ!

**Նշում:** Եթե MCP server-ը չի աշխատում, կարող եք ուղարկել ինձ:
- Figma link-ը (shareable, "Anyone with the link")
- Screenshots-ները
- Design tokens-ները (եթե export եք արել)
- CSS/Tailwind classes-ները (Dev Mode-ից)

