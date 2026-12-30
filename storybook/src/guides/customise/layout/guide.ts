import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Layout',
    lead: 'A `FitRow` keeps titles, commands and search on one line for as long as the width allows.',
    iconName: 'Tiles',
    imports: "import { CommandBar, FitRow, useCompact, useOptionalFitRow } from '@talxis/frontend'",
    knowledge: ['design', 'extending'],
    sections: [
        {
            title: 'Commands that become icons',
            text: 'When the labels no longer fit, `useCompact()` tells every command in the row to draw its icon.',
            example: 'icons',
            demo: {
                steps: [
                    { say: 'The party is on Friday and the flowers are ordered. Mark that done.', do: 'click', target: 'button[title="Mark done"]', pause: 1600 },
                    { say: 'Now give the list as little room as a side panel: the commands become icons.', do: 'drag', target: '.ms-Slider-thumb', by: { x: -330, y: 0 }, pause: 2200 },
                    { say: 'They still do their job. Take the flowers off the list.', do: 'click', target: 'button[title="Delete"]', pause: 2400 },
                ],
            },
            suggestions: ['Add an Edit command that renames the task', 'Make New a primary button'],
        },
        {
            title: 'Commands that fold into a menu',
            text: 'Put the `CommandBar` in an item that fills: what does not fit moves into its menu.',
            example: 'menu',
            demo: {
                steps: [
                    { say: 'Nobody reads the packing note. With this much room, every tool is in the row.', do: 'click', target: 'text:Bold', pause: 1600 },
                    { say: 'Make the window smaller, and the last tools move behind the three dots.', do: 'drag', target: '.ms-Slider-thumb', by: { x: -177, y: 0 }, pause: 1600 },
                    { say: 'Highlight waits in there, and works as before.', do: 'click', target: '.ms-CommandBar-overflowButton', pause: 1200 },
                    { say: 'Highlight waits in there, and works as before.', do: 'click', target: 'text:Highlight', pause: 1800 },
                    { say: 'Smaller still: all the tools are in the menu, and only now the title shortens.', do: 'drag', target: '.ms-Slider-thumb', by: { x: -200, y: 0 }, pause: 2600 },
                ],
            },
            suggestions: ['Add an Underline command', 'Keep Highlight in the menu at any width'],
        },
        {
            title: 'A title beside a search',
            text: '`minWidth` lets the title shorten, and `fill` gives the search all the width left over.',
            example: 'title-and-search',
            demo: {
                steps: [
                    { say: 'Vienna is asking about its orders. The search has plenty of room.', do: 'click', target: 'input[placeholder="Search"]', pause: 200 },
                    { say: 'Vienna is asking about its orders. The search has plenty of room.', do: 'type', text: 'Vienna', pause: 1600 },
                    { say: 'In a narrow panel the search gives way first, and then the title shortens.', do: 'drag', target: '.ms-Slider-thumb', by: { x: -266, y: 0 }, pause: 2400 },
                    { say: 'When even that is too wide, the search takes a line of its own.', do: 'drag', target: '.ms-Slider-thumb', by: { x: -120, y: 0 }, pause: 2600 },
                ],
            },
            suggestions: ['Keep at least 160 px for the search', 'Add a New order button after the search'],
        },
        {
            title: 'Two sides',
            text: 'A `FitRow.Group` puts its items on the left or on the right, still on one line.',
            example: 'two-sides',
            demo: {
                steps: [
                    { say: 'Marta took the train to Vienna. That is fine: approve it.', do: 'click', target: 'button[title="Approve"]', pause: 1600 },
                    { say: 'Browse on the left. The next claim is a €340 karaoke night…', do: 'click', target: 'button[title="Next"]', pause: 1800 },
                    { say: 'On a phone the labels go, but each side stays where it was.', do: 'drag', target: '.ms-Slider-thumb', by: { x: -330, y: 0 }, pause: 2200 },
                    { say: 'So you know where to press: no karaoke this time.', do: 'click', target: 'button[title="Reject"]', pause: 2400 },
                ],
            },
            suggestions: ['Go to the next claim after each decision', 'Add an Ask for a receipt command on the right'],
        },
        {
            title: 'A search over the whole row',
            text: 'With `useOptionalFitRow()` a part hides the others while it needs the room.',
            example: 'whole-row',
            demo: {
                steps: [
                    { say: 'The search is only a magnifier, so it fits a list as narrow as this.', do: 'drag', target: '.ms-Slider-thumb', by: { x: -330, y: 0 }, pause: 1400 },
                    { say: 'Open it, and it takes the whole row.', do: 'click', target: 'button[title="Search"]', pause: 1600 },
                    { say: 'Who do you know at Fabrikam? Anna and Lucie.', do: 'type', text: 'Fabrikam', pause: 2000 },
                    { say: 'Close it, and the title and the commands are back.', do: 'click', target: 'button[title="Close the search"]', pause: 2400 },
                ],
            },
            suggestions: ['Close the search with Escape', 'Show how many contacts match'],
        },
    ],
}
