# MoreAI 主按钮默认态 / Hover 样式

来源：`moreai_frontend` 分支 `test-moreai` @ `01a3e614438f`（mirror 检出）。

---

## 1. 截图「创建」——建群卡 `CreateGroupFooter`

文件：`src/pages/Dashboard/Conversations/ConversationDetail/chat-ui/types/create_group/card.tsx`

| 态 | 样式（token → 实色） |
|---|---|
| **默认** | `h:30` `rounded:8` `px:16` 白字；底：`linear-gradient(180deg, #548bf9 0%, #3b7af9 100%)`（`--color-brand-4` → `--color-brand-3`）；边：`1px solid #84acfb`（`--color-brand-6`） |
| **Dark 边** | `border: #2255ad`（`--color-brand-dark-4`）；填充同浅色 brand-4/3 渐变 |
| **Hover** | `opacity: 0.9`（整钮，不是换色） |
| **Disabled** | `opacity: 0.3` + `cursor: not-allowed` |

```css
/* 等价展开 */
.btn-create {
  height: 30px;
  min-width: 64px;
  padding: 0 16px;
  border-radius: 8px;
  color: #fff;
  border: 1px solid #84acfb; /* dark: #2255ad */
  background: linear-gradient(180deg, #548bf9 0%, #3b7af9 100%);
  transition: opacity 150ms;
}
.btn-create:hover:not(:disabled) {
  opacity: 0.9;
}
.btn-create:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
```

源码 className 要点：

```
inline-flex h-[30px] min-w-16 ... rounded-[8px]
border border-[var(--color-brand-6)]
bg-[linear-gradient(180deg,var(--color-brand-4)_0%,var(--color-brand-3)_100%)]
hover:opacity-90 disabled:opacity-30
dark:border-[var(--color-brand-dark-4)]
```

---

## 2. 通用主按钮 `Button variant="default"`

文件：

- `src/components/button-variants.ts`
- `src/styles/tokens/colors-base.light.css`
- `src/styles/tokens/colors-base.dark.css`

| 模式 | 默认 bg | Hover | Active | Disabled |
|---|---|---|---|---|
| **Light** | `#0a59f7` (`brand-1`) | `#3b7af9` (`brand-3`) | `#6c9bfa` (`brand-5`) | `#dae6fe` (`brand-10`) |
| **Dark** | `#317af7` (`brand-dark-1`) | `#2762c6` (`brand-dark-3`) | `#1d4994` (`brand-dark-5`) | `#0a1831` (`brand-dark-9`) |

尺寸 default：`h-8` `rounded-[8px]` `px-4` `text-sm` / `leading-[22px]`，白字。无描边、无外发光。

```css
/* Light */
.btn-primary {
  height: 32px;
  padding: 5px 16px;
  border-radius: 8px;
  border: none;
  color: #fff;
  background: #0a59f7;
}
.btn-primary:hover:not(:disabled) {
  background: #3b7af9;
}
.btn-primary:active:not(:disabled) {
  background: #6c9bfa;
}
.btn-primary:disabled {
  background: #dae6fe;
  color: #fff;
}

/* Dark */
.dark .btn-primary {
  background: #317af7;
}
.dark .btn-primary:hover:not(:disabled) {
  background: #2762c6;
}
.dark .btn-primary:active:not(:disabled) {
  background: #1d4994;
}
.dark .btn-primary:disabled {
  background: #0a1831;
  color: #fff;
}
```

---

## 3. 带 rim 的强调主钮（登录 / 发送）

Figma `584:29924`。文件：`src/styles/tokens/colors-component.css`、`src/components/composer-send-button.tsx`、`src/pages/Login/index.tsx`。

Token：

| Token | 值 |
|---|---|
| `--composer-send-from` / `--login-btn-from` | `#4a85ff` |
| `--composer-send-to` / `--login-btn-to` | `#3370ff` |
| `--composer-send-rim` / `--login-btn-border` / `--color-brand-6` | `#84acfb` |
| Hover overlay | `color-mix(in srgb, #0a59f7 50%, transparent)` |

```css
/* 默认：竖向品牌渐变 + brand6 顶沿描边 */
.composer-send-button {
  background:
    linear-gradient(180deg, #4a85ff 0%, #3370ff 100%) padding-box,
    linear-gradient(180deg, #84acfb 0%, transparent 100%) border-box;
  border: 1px solid transparent;
  color: #fff;
}

/* Hover / Disabled：叠 50% brand-1，描边变实色 brand-6 */
.composer-send-button:hover:not(:disabled),
.composer-send-button:disabled {
  background:
    linear-gradient(0deg, rgba(10, 89, 247, 0.5), rgba(10, 89, 247, 0.5)) padding-box,
    linear-gradient(180deg, #4a85ff 0%, #3370ff 100%) padding-box,
    #84acfb border-box;
}

/* Login 主按钮（简化） */
.login-primary {
  height: 54px;
  border-radius: 12px;
  border: 1px solid #84acfb;
  background: linear-gradient(to bottom, #4a85ff, #3370ff);
  color: #fff;
}
.login-primary:hover:not(:disabled) {
  filter: brightness(1.05);
}
```

---

## Brand 色板（摘录）

### Light（`colors-base.light.css`）

| Token | Hex |
|---|---|
| `--color-brand-1` | `#0a59f7` |
| `--color-brand-2` | `#236af8` |
| `--color-brand-3` | `#3b7af9` |
| `--color-brand-4` | `#548bf9` |
| `--color-brand-5` | `#6c9bfa` |
| `--color-brand-6` | `#84acfb` |
| `--color-brand-10` | `#dae6fe` |

### Dark（`colors-base.dark.css`）

| Token | Hex |
|---|---|
| `--color-brand-dark-1` | `#317af7` |
| `--color-brand-dark-3` | `#2762c6` |
| `--color-brand-dark-4` | `#2255ad` |
| `--color-brand-dark-5` | `#1d4994` |
| `--color-brand-dark-9` | `#0a1831` |

---

## 选用说明

| 场景 | 用哪套 |
|---|---|
| 复刻截图「创建」建群卡 | **§1** |
| 系统 Primary（`<Button>`） | **§2** |
| 要 rim / 内描边感（发送、登录） | **§3** |

未核验线上部署 SHA 是否仍为该 commit；未用 DevTools 对像素。
