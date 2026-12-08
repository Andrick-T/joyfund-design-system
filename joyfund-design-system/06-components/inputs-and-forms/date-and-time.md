# Date and Time

## 1. Purpose

Date and Time components allow users to select, view, and modify date and time values through consistent interface controls.

They support scheduling, date-based filtering, record entry, and other workflows requiring temporal information.

The specification covers:

- Date Picker
- Time Picker
- Date and Time Picker

These components share interaction and accessibility principles but must preserve the distinction between date-only, time-only, and combined values.

## 2. Date Picker

### Anatomy

The Date Picker consists of:

1. **Label:** Identifies the requested date.
2. **Input container:** Displays the selected date or placeholder.
3. **Calendar indicator:** Communicates that the field opens a date-selection interface.
4. **Calendar panel:** Provides navigation and date selection.
5. **Supporting text:** Optional guidance.
6. **Validation message:** Displays a date-related error when applicable.

### Visual Specification

- Follow the standard Text Field visual language.
- Display the selected date using the active locale's date format.
- Position the calendar indicator consistently at the trailing side.
- Display the calendar in a clearly structured layout with identifiable days and weekdays.
- Visually distinguish the current date, selected date, unavailable dates, and dates outside the current month.
- Use semantic tokens for selection, focus, disabled, and feedback states.

### Calendar Behavior

- Provide previous and next month navigation.
- Display weekday names according to the active locale.
- Allow direct selection of an available date.
- Support minimum and maximum date constraints.
- Clearly distinguish unavailable dates from selectable dates.
- Preserve the current selection when the calendar is dismissed without a new selection.
- Allow users to navigate between months without losing the selected date.

## 3. Time Picker

### Anatomy

The Time Picker consists of:

1. **Label:** Identifies the requested time.
2. **Input container:** Displays the selected time or placeholder.
3. **Time indicator:** Communicates that a time-selection interface is available.
4. **Selection interface:** Provides the available time values.
5. **Supporting text:** Optional guidance.
6. **Validation message:** Displays a time-related error when applicable.

### Visual Specification

- Follow the standard Text Field visual language.
- Display the time using the active locale's preferred format.
- Clearly distinguish hours and minutes.
- Display AM/PM when the selected locale uses a 12-hour clock.
- Do not display AM/PM when using a 24-hour clock.
- Keep the selected value visually prominent.

### Time Selection Behavior

- Support hour and minute selection.
- Respect the configured minute intervals when applicable.
- Support configurable minimum and maximum times.
- Prevent selection of unavailable time slots when the parent workflow provides availability constraints.
- Preserve the selected time when the picker is dismissed without confirmation.

The component must not assume that every time value is available.

## 4. Combined Date and Time Picker

The combined component allows users to select a date and a time within one logical interaction.

It must:

- Make the date and time values independently understandable.
- Clearly communicate whether both values are required.
- Preserve the relationship between the selected date and time.
- Support date and time constraints supplied by the parent context.
- Display the final combined value using the active locale.

On constrained mobile layouts, date and time selection may be presented through separate native selection interfaces while remaining one logical form field.

## 5. Interaction States

| State        | Requirements                                           |
| ------------ | ------------------------------------------------------ |
| Empty        | Displays the appropriate placeholder                   |
| Focused      | Clearly highlights the active field                    |
| Open         | Displays the relevant selection interface              |
| Selected     | Identifies the currently selected value                |
| Current date | Visually distinguishes today's date                    |
| Disabled     | Prevents selection                                     |
| Unavailable  | Prevents selection of restricted dates or times        |
| Error        | Displays the associated validation message             |
| Loading      | Used when date or time availability is being retrieved |

Selected, current, unavailable, and focused states must remain distinguishable without relying exclusively on color.

## 6. Date and Time Formatting

Formatting must follow the active application locale.

- Support French and English.
- Use locale-aware date ordering and month names.
- Use the 24-hour format by default for JoyFund's French-language experience.
- Support locale-appropriate time formatting for English.
- Avoid ambiguous numeric date representations where the month and day could be confused.
- Keep machine-readable values separate from localized display strings.

Date-only values must not be converted into timestamps in a way that causes unintended date shifts across time zones.

For combined date and time values, the application must define and preserve the relevant time zone.

## 7. Constraints and Data Handling

The components may receive constraints from their parent context, including:

- Minimum and maximum dates.
- Minimum and maximum times.
- Disabled dates.
- Unavailable time slots.
- Allowed selection intervals.
- Required date or time values.

The components must present these constraints accurately but must not independently determine business availability.

Date-only, time-only, and combined values must retain their respective data semantics.

## 8. Platform Behavior

### Web

- Use an accessible calendar and time-selection interface.
- Support keyboard navigation within the calendar.
- Provide clear previous and next month controls.
- Ensure selected dates and times are announced appropriately.
- Dismiss selection panels without unintentionally changing the value.
- Support browser zoom and narrow responsive layouts.

### Mobile

- Prefer native date and time selection conventions where appropriate.
- Use platform-appropriate picker interfaces.
- Preserve the selected value when the picker is dismissed.
- Respect touch targets, safe areas, and system text scaling.
- Prevent the keyboard or picker from obscuring important form context.

Both platforms must preserve the same data semantics and selection constraints.

## 9. Accessibility

- Associate every picker with a visible label.
- Expose selected values and unavailable options programmatically.
- Provide accessible names for calendar navigation controls.
- Support keyboard navigation on Web.
- Support screen readers and native accessibility services on mobile.
- Preserve visible focus indicators.
- Associate validation messages with the relevant field.
- Do not communicate availability or selection exclusively through color.

## 10. Component API

The conceptual component APIs include:

| Component            | Properties                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------- |
| Date Picker          | `value`, `label`, `minDate`, `maxDate`, `disabledDates`, `locale`, `disabled`, `error`, `onChange`  |
| Time Picker          | `value`, `label`, `minTime`, `maxTime`, `minuteInterval`, `locale`, `disabled`, `error`, `onChange` |
| Date and Time Picker | `date`, `time`, `timeZone`, `minDateTime`, `maxDateTime`, `locale`, `disabled`, `error`, `onChange` |

Implementations may adapt property names to platform conventions while preserving the component contracts.

## 11. Boundaries

Date and Time components do not:

- Determine business scheduling rules.
- Calculate appointment availability independently.
- Manage booking or reservation workflows.
- Determine campaign deadlines.
- Perform time zone conversion as an application business operation.
- Submit forms or persist selected values independently.

These responsibilities belong to the relevant application workflows and domain logic.
