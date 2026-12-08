# Statistics

## 1. Purpose

Statistics components present quantitative information that helps users understand activity, performance, and operational outcomes within JoyFund.

They transform raw values into readable summaries while preserving their meaning, context, and limitations.

Statistics are used across donor account areas, frontline workspaces, and administrative dashboards.

The component is responsible for presentation, not calculation or interpretation of authoritative business metrics.

## 2. Component Types

### Statistic Display

Presents one primary metric with an optional label, supporting description, and contextual indicator.

Typical examples include:

- Total donations.
- Number of active campaigns.
- Assigned beneficiaries.
- Pending tasks.
- Completed operations.

### Statistic Group

Organizes several related metrics into a consistent visual group.

It supports comparison and quick scanning without turning every value into a separate decorative card.

### Trend Indicator

Communicates a change in a metric over a defined comparison period.

It may include:

- Direction of change.
- Absolute or percentage difference.
- Comparison period.
- Supporting context.

A trend must not imply improvement simply because a value increased. Its meaning depends on the metric.

### Data Visualization

Charts may be used when a visual representation provides meaningful insight that is difficult to obtain from individual values.

Examples include donation trends, campaign activity over time, and operational distributions.

Charts must include an understandable title, relevant labels, and accessible textual alternatives.

## 3. Anatomy

A Statistic Display may contain:

1. **Label:** Identifies the measured metric.
2. **Primary value:** Presents the main quantitative result.
3. **Supporting context:** Explains the scope, unit, or measurement period.
4. **Trend indicator:** Optionally communicates change over time.
5. **Comparison reference:** Identifies the baseline used for comparison.

Only relevant elements should be displayed.

The primary value must remain the strongest visual element.

## 4. Visual Specification

- Use semantic typography and color tokens.
- Give primary values clear visual prominence.
- Use tabular numerals for aligned numerical information.
- Maintain consistent alignment within statistic groups.
- Keep labels concise and descriptive.
- Use sufficient whitespace to separate unrelated metrics.
- Avoid excessive borders, shadows, and nested cards.
- Do not use color as the only indicator of positive or negative change.

### Numeric Hierarchy

- Primary values should be immediately scannable.
- Labels should remain clearly associated with their values.
- Supporting descriptions should be visually secondary.
- Units and currency must not be omitted when their absence could cause ambiguity.

Statistics must remain readable at both desktop and mobile sizes.

## 5. Metric Presentation Rules

Every displayed metric must preserve its meaning.

- Distinguish counts, amounts, percentages, durations, and rates.
- Display the relevant currency for monetary values.
- Use localized number formatting.
- Avoid unnecessary decimal precision.
- Distinguish zero from unavailable or missing data.
- Identify the relevant period when a value is time-dependent.
- Do not compare values with different scopes or measurement periods without making the distinction explicit.
- Do not imply that a displayed total represents all activity when the underlying data is filtered or incomplete.

For financial metrics, the component must preserve the supplied amount and currency without independently recalculating financial values.

## 6. Trend Indicators

Trend indicators may use directional icons and concise supporting text.

Rules:

- Identify the comparison period.
- Distinguish absolute change from percentage change.
- Use positive and negative visual treatments only when their meaning is contextually correct.
- Do not interpret every increase as positive or every decrease as negative.
- Avoid showing a trend when there is no valid comparison baseline.
- Communicate neutral or unchanged values without implying movement.

A trend indicator is supplementary information. It must not replace the primary metric or its context.

## 7. Role-Specific Usage

### Donor

Statistics may summarize:

- Total donated.
- Number of donations.
- Active recurring commitments.
- Donation history over a defined period.

Financial summaries must clearly distinguish completed transactions from pending or failed transactions.

### Frontline

Statistics may summarize:

- Assigned beneficiaries.
- Open cases or tasks.
- Completed operational activities.
- Pending follow-ups.

Only information authorized for the current user's assignments and operational context may be displayed.

### Administrative Roles

Statistics may summarize:

- Campaign activity.
- Donation activity.
- Operational workload.
- User or institutional activity.
- Relevant platform-level indicators.

Administrative statistics must respect role permissions, data scope, and privacy requirements.

## 8. Responsive Behavior

### Web

- Use grouped layouts that support comparison between related metrics.
- Align values consistently across dashboard sections.
- Support charts and expanded supporting context when useful.
- Avoid excessive metric density that makes interpretation difficult.

### Mobile

- Prioritize the most actionable or relevant metrics.
- Use compact statistic groups.
- Preserve readable values and labels without horizontal scrolling.
- Avoid shrinking text to fit excessive numbers of metrics on one row.
- Allow metrics to stack vertically when necessary.

The same underlying metric definitions must be preserved across platforms.

## 9. Loading, Empty, and Error States

### Loading

Use a skeleton or appropriate loading indicator when metric data is being retrieved.

Avoid displaying misleading placeholder values such as `0` when the actual value is not yet known.

### Empty

Communicate when no relevant activity or records exist within the selected scope.

A legitimate zero value must remain distinguishable from unavailable data.

### Error

If metric data cannot be retrieved, communicate that the information is temporarily unavailable.

Do not silently replace failed requests with zero values or outdated figures presented as current.

## 10. Accessibility

- Provide meaningful labels for all metrics.
- Associate values with their units and measurement periods.
- Ensure sufficient text contrast.
- Preserve readable numeric formatting.
- Do not communicate trends through color alone.
- Provide accessible descriptions for chart-based information.
- Ensure charts have an equivalent textual summary or data representation.
- Support screen readers and dynamic text scaling.

Charts must not be the only way to access essential quantitative information.

## 11. Localization

All labels, descriptions, trend messages, and accessibility text must use JoyFund's localization system.

- Support French and English.
- Apply locale-aware number formatting.
- Format monetary values with the correct currency.
- Use localized percentage and date formatting.
- Allow translated labels to expand naturally.
- Avoid hardcoded units and measurement descriptions.

The underlying numeric value must remain separate from its localized display representation.

## 12. Conceptual API

### Statistic Display

| Property         | Purpose                             |
| ---------------- | ----------------------------------- |
| `label`          | Metric description                  |
| `value`          | Supplied numeric value              |
| `formattedValue` | Optional preformatted display value |
| `unit`           | Measurement unit or currency        |
| `description`    | Supporting context                  |
| `trend`          | Optional comparison information     |
| `period`         | Measurement period                  |
| `loading`        | Loading state                       |
| `error`          | Data retrieval error                |

### Statistic Group

| Property  | Purpose                       |
| --------- | ----------------------------- |
| `items`   | Related statistic entries     |
| `variant` | Group presentation            |
| `columns` | Optional layout configuration |

### Trend Indicator

| Property           | Purpose                               |
| ------------------ | ------------------------------------- |
| `direction`        | Increase, decrease, or unchanged      |
| `value`            | Change amount                         |
| `unit`             | Absolute or percentage representation |
| `comparisonPeriod` | Reference period                      |
| `description`      | Contextual explanation                |

Implementations must preserve the distinction between raw values and formatted presentation.

## 13. Boundaries

Statistics components do not:

- Calculate authoritative financial or operational metrics.
- Determine business performance classifications.
- Infer causality from observed trends.
- Replace analytical reporting tools.
- Define dashboard information architecture.
- Fetch or aggregate data independently.
- Expose unauthorized or identifiable beneficiary information.
- Present incomplete or failed data as verified results.
