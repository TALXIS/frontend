# Page layout and design

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers everything around its controls: page layout with `Flex` and `FitRow`, height, the app shell, Fluent UI rules and narrow screens.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

The library draws records. The navigation, header, pages, headings and empty states around them are yours: laid out with the library's `Flex` and `FitRow`, and built from Fluent UI v8 (`@fluentui/react`), the design system the controls are drawn in. Follow the rules here and the app looks like one product. Colours and dark mode: `talxis-frontend-theming.md`.

## Fill the window

`App` covers the browser window and stacks its children in a column. It needs no CSS in `index.html` and no `className`. From there down:

1. Every box above the part that scrolls takes the space it is given: a `Flex.Row` or `Flex.Column` with `fill`, or a `Flex.Fill`.
2. The control has `height='100%'` and a `Flex.Fill` of its own, unless it is alone in its box. Its rows scroll while the header and navigation stay put.

Never `position: fixed`, `100vh` or a height worked out in code. When a control collapses or stretches the page, a box above it has neither `fill` nor a height; walk up from the control and fix the first one.

| Where the app runs | `App` |
|---|---|
| The whole page, or an iframe that has a height | `<App>` |
| A part of a page something else draws | `height='400px'`, `'100%'` of a parent with a height, or `'auto'` for as tall as its content |
| An iframe that grows with its content | `height='auto'` |
| A PCF control | No `App`: it would cover the form. Start with `<Flex.Root>` (`talxis-frontend-pcf.md`, "Set the height") |

## Lay out with `Flex`

A layout is made of these blocks. Write no `display`, `flex`, `minHeight: 0` or `overflow` CSS of your own.

| Block | Its size | What it holds |
|---|---|---|
| `Flex.Root` | Its parent's space, or the `height` you give it, such as `'400px'` or `'auto'` | Starts a layout: a page, what a dialog or panel holds. Stacks its children, or puts them side by side with `direction='row'` |
| `Flex.Row`, `Flex.Column` | As big as its content; with `fill` the space the others leave. No `height` | Children side by side, or stacked. A row with `wrap` continues on the next line |
| `Flex.Fill` | The space the others leave, in shares: `grow={2}` takes twice as much as `1` | A plain box around one control or some text |
| `Flex.Shrink` | As wide as its content, and gives way before the others | One part of a row, such as a title |

| Prop | On | Does |
|---|---|---|
| `gap` | Root, Row, Column | The space between the children |
| `align` | Root, Row, Column | Across the direction: `'stretch'` (default), `'start'`, `'center'`, `'end'`, `'baseline'` |
| `justify` | Root, Row, Column | Along it: `'start'` (default), `'center'`, `'end'`, `'space-between'` |
| `padding` | All but Shrink | The space inside the box |
| `overflow` | All but Shrink | `'auto'` makes this the box that scrolls, `'hidden'` cuts off |
| `minWidth` | All | Never narrower, unless its parent is |
| `minHeight` | All but Shrink | Never lower |
| `className`, `ref`, any `div` prop | All | A `className` from `mergeStyles` wins over the block's own CSS. It is for looks and fixed sizes: a colour, a border, `width: 200` |
| `components={{ onRender }}` | All | Draws the box as another element, such as a `ThemeProvider`; spread the props onto it |

The usual layouts:

```tsx
import * as React from 'react'
import { DefaultButton, mergeStyles, PrimaryButton, Text } from '@fluentui/react'
import { Card, Flex } from '@talxis/frontend'

//the title and the buttons stay, the fields scroll
export const NewOrder = (props: { fields: React.ReactNode; onSave: () => void; onCancel: () => void }) => <Flex.Root>
    <Flex.Row padding={16}><Text as='h1' variant='xLarge'>New order</Text></Flex.Row>
    <Flex.Fill overflow='auto' padding='0 16px'>{props.fields}</Flex.Fill>
    <Flex.Row padding={16} gap={8} justify='end'>
        <PrimaryButton text='Save' onClick={props.onSave} />
        <DefaultButton text='Cancel' onClick={props.onCancel} />
    </Flex.Row>
</Flex.Root>

//a page of cards that scrolls as a whole: as many beside each other as fit, equally tall
const CARD_CLASS = mergeStyles({ flexGrow: 1 })
export const Rooms = (props: { rooms: { id: string; name: string; seats: number }[] }) => <Flex.Root overflow='auto' padding={24} gap={16}>
    <Text as='h1' variant='xLarge'>Rooms</Text>
    <Flex.Row wrap gap={16}>
        {props.rooms.map(room => <Flex.Column key={room.id} fill minWidth={300}>
            <Card.Root className={CARD_CLASS}>
                <Card.Header><Card.Title>{room.name}</Card.Title></Card.Header>
                <Card.Body><Text>{`Up to ${room.seats} guests`}</Text></Card.Body>
            </Card.Root>
        </Flex.Column>)}
    </Flex.Row>
</Flex.Root>

//a list with height='100%' beside the details of its open record, each scrolling by itself
export const ListAndDetails = (props: { list: React.ReactNode; details?: React.ReactNode }) => <Flex.Root direction='row'>
    <Flex.Fill grow={2}>{props.list}</Flex.Fill>
    {props.details && <Flex.Fill minWidth={360} overflow='auto' padding={16}>{props.details}</Flex.Fill>}
</Flex.Root>
```

- **`fill`, `Flex.Fill` and `Flex.Shrink` work only directly inside a Root, Row or Column** (`App` is one too), or in a `FitRow`. In a `Flex.Fill` start again with a `Flex.Root`.
- **A `Flex.Root` beside other parts** shares the space with them. Give it `height='auto'`, or use a Row or Column.
- **A button directly in a column is as wide as the column.** Put it in a `Flex.Row`, or set `align='start'`.
- **In a row with `wrap`** a part that fills wraps only when it has a `minWidth`, and the parts on the last line stretch over all of it.
- **Either the page scrolls or the control does.** A control with `height='100%'` does not go into a box with `overflow='auto'`. On a page that scrolls, give it a fixed height, such as `'480px'`.
- **A dialog grows with its content:** start with `<Flex.Root height='300px'>`. The body of a `Panel` has a height, which a plain `Flex.Root` fills.
- For a box another library draws, spread `getFlexStyles({ direction, fill, gap, … })` or `getFlexFillStyles({ … })` into your `mergeStyleSets`.

## Keep a row on one line

`FitRow` is for a title with buttons or a toolbar. As it gets narrower, its parts first shrink, then turn compact, and only then wrap.

```tsx
import { DefaultButton, IconButton, Text } from '@fluentui/react'
import { FitRow, Flex, TooltipHost, useCompact } from '@talxis/frontend'

const Action = (props: { text: string; iconName: string; onClick: () => void }) => useCompact()
    ? <TooltipHost content={props.text}><IconButton iconProps={{ iconName: props.iconName }} ariaLabel={props.text} onClick={props.onClick} /></TooltipHost>
    : <DefaultButton text={props.text} iconProps={{ iconName: props.iconName }} onClick={props.onClick} />

export const OrderBar = (props: { title: string; onEdit: () => void; onShare: () => void }) => <FitRow.Root>
    <FitRow.Start><Flex.Shrink minWidth={80}><Text variant='large' nowrap>{props.title}</Text></Flex.Shrink></FitRow.Start>
    <FitRow.End>
        <Action text='Edit' iconName='Edit' onClick={props.onEdit} />
        <Action text='Share' iconName='Share' onClick={props.onShare} />
    </FitRow.End>
</FitRow.Root>
```

- `FitRow.Start` and `FitRow.End` take anything and draw it against their side. For a row without sides put each part in a `FitRow.Item`. Anything else directly in `FitRow.Root` throws.
- How much of the row a part takes is said inside it: `Flex.Shrink` gives way first, `<Flex.Fill minWidth={120}>` takes what is left, such as a search box.
- `useCompact()` is `true` once the parts would wrap. A part that ignores it keeps its size.
- `useOptionalFitRow()?.showOnly()` in a part hides the others, such as while a search is open; `showAll()` brings them back.
- The headers and footers of `DatasetControl` and `Card` are such rows. `DatasetControl.ViewSwitcher`, `DatasetControl.Ribbon` and `Card.Title` size themselves in them.

## An app shell

The library has no shell control yet, so build it: a bar in the brand colour with the app's name and app-wide commands, navigation on the left, the page in the rest. An app with a single page needs no navigation and no bar; let its list fill the window.

```tsx
import * as React from 'react'
import { mergeStyles, Text } from '@fluentui/react'
import { createDarkTheme, createLightTheme, FluentProvider, NavDrawer, NavDrawerBody, NavItem, type BrandVariants, type Theme } from '@fluentui/react-components'
import { Money20Regular, TaskListLtr20Regular } from '@fluentui/react-icons'
import { Flex, getTextColorForBackground, mixColors, Ribbon, ThemeProvider, useTheme, useThemeBuilder, type IRibbonCommand, type ITheme } from '@talxis/frontend'

const BRAND_STEPS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160]

//v9's brand ramp from the app theme's primary colour, which is step 80
const createNavTheme = (theme: ITheme): Theme => {
    const primary = theme.palette.themePrimary
    const brand = Object.fromEntries(BRAND_STEPS.map(step => [step, step <= 80 ? mixColors(primary, '#000000', step / 80) : mixColors(primary, '#ffffff', (160 - step) / 80)])) as unknown as BrandVariants
    const base = theme.isInverted ? createDarkTheme(brand) : createLightTheme(brand)
    return { ...base, fontFamilyBase: theme.fonts.medium.fontFamily ?? base.fontFamilyBase }
}

const loadAppCommands = async (): Promise<IRibbonCommand[]> => [
    { id: 'help', label: 'Help', icon: { name: 'Help', only: true }, onExecute: () => { window.open('/help') } },
]

const BAR_CLASS = mergeStyles({ height: 48 })
//the drawer is as tall as the box around it
const NAV_CLASS = mergeStyles({ display: 'flex' })

interface IShellProps {
    page: string
    onPageChange: (page: string) => void
    children: React.ReactNode
}

export const Shell = (props: IShellProps) => {
    const theme = useTheme()
    const navTheme = React.useMemo(() => createNavTheme(theme), [theme])
    const onBrand = getTextColorForBackground(theme.palette.themePrimary)
    const barTheme = useThemeBuilder({ colors: { primary: onBrand, background: theme.palette.themePrimary, text: onBrand } })
    return <>
        <Flex.Row align='center' gap={16} padding='0 16px' className={BAR_CLASS} components={{ onRender: boxProps => <ThemeProvider {...boxProps} theme={barTheme} /> }}>
            <Text variant='large'>Sales</Text>
            <Flex.Fill><Ribbon.Root align='end' onLoad={loadAppCommands} /></Flex.Fill>
        </Flex.Row>
        <Flex.Row fill>
            <FluentProvider theme={navTheme} className={NAV_CLASS}>
                <NavDrawer open type='inline' selectedValue={props.page} onNavItemSelect={(_event, data) => props.onPageChange(data.value)}>
                    <NavDrawerBody>
                        <NavItem value='deals' icon={<Money20Regular />}>Deals</NavItem>
                        <NavItem value='tasks' icon={<TaskListLtr20Regular />}>Tasks</NavItem>
                    </NavDrawerBody>
                </NavDrawer>
            </FluentProvider>
            <Flex.Fill role='main'>{props.children}</Flex.Fill>
        </Flex.Row>
    </>
}
```

Render it directly inside `App`. Its child is the page: a list with `height='100%'`, or a `Flex.Root`. The navigation is the one place for Fluent v9 (`npm install @fluentui/react-components @fluentui/react-icons`): v8's `Nav` looks dated beside the controls. It needs the `FluentProvider`, or it renders without styles.

## Which component

| The page needs | Use |
|---|---|
| Two to four areas in little room | Fluent `Pivot` with `headersOnly` above the page, instead of the drawer |
| Tabs inside a page | Fluent `Pivot` |
| A path back up | Fluent `Breadcrumb` |
| Spacing and layout | `Flex` and `FitRow`, as above; not Fluent's `Stack`, nor CSS |
| Headings and text | Fluent `Text` with a `variant` |
| Buttons not about records | Fluent `PrimaryButton`, `DefaultButton`, `IconButton` |
| A bar of commands | the library's `Ribbon` or `CommandBar` (`talxis-frontend-ribbon.md`) |
| A side panel, dialog, menu, tooltip, callout, combo box, date picker | the library's `Panel`, `Dialog`, `ContextualMenu`, `TooltipHost`, `Callout`, `ComboBox`, `DatePicker`: Fluent's props, drawn in the app's theme, which Fluent's own are not |
| A message about the page | Fluent `MessageBar`; one about a list or form goes to that control's notifications |
| A card, a labelled value, a coloured status, a progress bar | the library's `Card`, `Field.Value`, `Field.OptionSet`, `Field.Progress` (`talxis-frontend-own-control.md`) |
| Waiting | the library's `Spinner`; controls show their own loading |
| Nothing here yet | a `Text` and one `PrimaryButton` that creates the first item, in `<Flex.Root align='center' justify='center' gap={12}>` |

## Rules for the look

- **A page that shows a list is only the list.** No padding, border, title or description around it: the control draws its own header and spacing, its view name is the page's title, and the navigation shows where the user is.
- **No tiles above a list** with totals and counts worked out by hand. They go stale when the user filters. Use the grid's totals row and groups.
- **Padding is for your own pages** of text, cards or a form: 16 or 24 on the page, gaps on a 4 px grid (4, 8, 12, 16, 24, 32).
- **Text sizes** come from `Text variant`: one `xLarge` title (`as='h1'`) on a page of your own, `mediumPlus` for sections, `medium` for text, `small` for details.
- **Colours** come from `useTheme()` of `@talxis/frontend`: `theme.semanticColors.bodyText`, `bodyDivider`, `bodyStandoutBackground`, `errorText`, `theme.palette.themePrimary`. Status colours come from `getTintColors`. No hex values.
- **Secondary text** (a date, a hint) is `mixColors(theme.semanticColors.bodyText, theme.semanticColors.bodyBackground, 0.7)`, which reads on a light and a dark page. `bodySubtext` and the `neutral…` greys of the light theme are too pale for text; keep them for icons and lines.
- **One primary button** per view; the rest are default buttons or commands.
- **Sentence case**: "New deal", not "New Deal".
- **Icons**: `iconProps={{ iconName: 'Add' }}`. An icon-only button has a `title` and an `ariaLabel`.
- **Styles** that are not layout go in a `mergeStyleSets` set made from the theme and memoised. No CSS files, no inline style objects, no Tailwind, Bootstrap or Material UI, and no raw `<button>`, `<input>` or `<table>`.
- **Fluent v9** only in the navigation: its buttons, inputs and dialogs do not follow the controls' theme.
- **Keyboard**: everything a mouse can do works with keys, and every input has a label.

```tsx
import * as React from 'react'
import { mergeStyles, Text } from '@fluentui/react'
import { Flex, mixColors, useTheme } from '@talxis/frontend'

export const About = () => {
    const { bodyText, bodyBackground } = useTheme().semanticColors
    const noteClass = React.useMemo(() => mergeStyles({ color: mixColors(bodyText, bodyBackground, 0.7) }), [bodyText, bodyBackground])
    return <Flex.Root overflow='auto' padding={24} gap={12}>
        <Text as='h1' variant='xLarge'>About this app</Text>
        <Text className={noteClass}>Prices are without tax.</Text>
    </Flex.Root>
}
```

## Narrow screens and phones

The controls fit themselves: the header of a `DatasetControl` and every `Ribbon` drop to icons and an overflow menu, and form sections drop to fewer columns. For parts of your own:

- **A row** of a title and buttons is a `FitRow`; parts that wrap into columns are a `Flex.Row` with `wrap`. Neither needs a breakpoint.
- **A page that changes as a whole**, such as a list or its details instead of both, asks `useCompact()` inside a `BreakpointCompactProvider`. That is a plain `div`, compact up to `maxCompactWidth` (479 when left out): draw a `Flex` box as one, so that it still fills.

```tsx
import * as React from 'react'
import { BreakpointCompactProvider, Flex, useCompact, type IFlexRenderProps } from '@talxis/frontend'

//the provider takes no ref
const BREAKPOINT = { onRender: ({ ref, ...boxProps }: IFlexRenderProps) => <BreakpointCompactProvider {...boxProps} maxCompactWidth={900} /> }

const Deals = (props: { list: React.ReactNode; details?: React.ReactNode }) => {
    const isCompact = useCompact()
    //hidden, the list keeps its search and scroll
    return <Flex.Row fill>
        <Flex.Fill grow={2} hidden={isCompact && !!props.details}>{props.list}</Flex.Fill>
        {props.details && <Flex.Fill minWidth={360} overflow='auto'>{props.details}</Flex.Fill>}
    </Flex.Row>
}

export const DealsPage = (props: React.ComponentProps<typeof Deals>) => <Flex.Root components={BREAKPOINT}><Deals {...props} /></Flex.Root>
```
