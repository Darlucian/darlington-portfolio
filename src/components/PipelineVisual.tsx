import { Column, Row, Text } from "@once-ui-system/core";

const nodes = ["Capture", "Qualify", "CRM", "Notify", "Report"];

export function PipelineVisual() {
  return (
    <Column
      fillWidth
      radius="l"
      border="neutral-alpha-weak"
      background="surface"
      padding="l"
      gap="16"
      style={{ overflow: "hidden" }}
      aria-label="Automation pipeline: Capture, Qualify, CRM, Notify, Report"
    >
      <Row fillWidth gap="8" s={{ direction: "column" }}>
        {nodes.map((node, index) => (
          <Row key={node} fillWidth gap="8" vertical="center">
            <Column
              flex={1}
              radius="m"
              border="neutral-alpha-medium"
              background="page"
              padding="12"
              horizontal="center"
            >
              <Text variant="label-strong-s">{node}</Text>
            </Column>
            {index < nodes.length - 1 && (
              <Row s={{ hide: true }} horizontal="center" aria-hidden="true">
                <Text onBackground="brand-weak" variant="heading-strong-m">
                  →
                </Text>
              </Row>
            )}
          </Row>
        ))}
      </Row>
    </Column>
  );
}
