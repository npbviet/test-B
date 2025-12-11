# CSS Architecture

Cấu trúc CSS được tổ chức theo **ITCSS (Inverted Triangle CSS)** và **BEM (Block Element Modifier)** methodology.

## Cấu trúc thư mục

```
styles/
├── abstracts/          # Variables, Mixins, Functions (không compile ra CSS)
│   ├── _variables.scss
│   └── mixins/
│       ├── _mixins.scss
│       ├── _responsive.scss
│       └── _utilities.scss
├── base/              # Reset, Typography, Globals
│   ├── _reset.scss
│   ├── _globals.scss
│   ├── _typography.scss
│   └── _index.scss
├── themes/            # Theme variables (CSS Custom Properties)
│   └── _variables.scss
└── main.scss          # Entry point - import tất cả
```

## Quy tắc import

1. **Abstracts** - Import đầu tiên (variables, mixins)
2. **Base** - Reset, typography, globals
3. **Themes** - CSS variables cho themes
4. **Components** - CSS Modules (tự động scoped)

## Sử dụng

### Variables
```scss
@use "@/styles/abstracts/variables" as vars;

.my-class {
  color: vars.$primary;
  border-radius: vars.$radius-md;
}
```

### Mixins
```scss
@use "@/styles/abstracts/mixins/mixins" as *;

.responsive {
  @include minWidth($md) {
    // styles
  }
}
```

### CSS Modules
Mỗi component có file `.module.scss` riêng:
```tsx
import styles from "./Component.module.scss";
```

## BEM Naming Convention

```scss
.block {}
.block__element {}
.block--modifier {}
.block__element--modifier {}
```

## Best Practices

1. ✅ Sử dụng CSS Modules cho component styles
2. ✅ Sử dụng variables từ `abstracts/_variables.scss`
3. ✅ Sử dụng mixins cho code reuse
4. ✅ Follow BEM naming convention
5. ✅ Import theo thứ tự: abstracts → base → themes
6. ❌ Không import CSS modules vào main.scss
7. ❌ Không sử dụng `!important` trừ khi thực sự cần thiết

