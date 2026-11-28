import { AbbrText } from "@/components/abbr-text.component";
import type { AbbreviationPlan } from "@/content/abbreviations.utils";
import type { ContentBlock } from "@/content/course.types";
import { Alert, Card, Flex, Link, List, ListItem, Table, Text, Title } from "@/ui";

const NO_PLAN: AbbreviationPlan = new Map();

/**
 * Renders one lesson content block with library components. `path` is the
 * block's address in the lesson (`blocks.<index>`); `plan` says which
 * abbreviations get a tooltip in which text (see `planLessonAbbreviations`).
 */
export function ContentBlockView({
  block,
  path = "",
  plan = NO_PLAN,
}: {
  block: ContentBlock;
  path?: string;
  plan?: AbbreviationPlan;
}) {
  const rich = (text: string, sub?: string) => (
    <AbbrText text={text} marks={plan.get(sub ? `${path}.${sub}` : path)} />
  );

  switch (block.type) {
    case "heading":
      return (
        <Title size="3" className="section-title">
          {block.text}
        </Title>
      );
    case "paragraph":
      return <Text>{rich(block.text)}</Text>;
    case "list":
      return (
        <List as={block.ordered ? "ordered" : "unordered"}>
          {block.items.map((item, i) => (
            <ListItem key={item}>{rich(item, `items.${i}`)}</ListItem>
          ))}
        </List>
      );
    case "table":
      return (
        <Flex column gap="sm">
          <Table wrap>
            <Table.Head>
              {block.headers.map((h) => (
                <Table.HeaderCell key={h}>{h}</Table.HeaderCell>
              ))}
            </Table.Head>
            <Table.Body>
              {block.rows.map((row, r) => (
                <Table.Row selectable={false} key={row.join("|")}>
                  {row.map((cell, c) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: cells are positional
                    <Table.Cell key={c}>{rich(cell, `rows.${r}.${c}`)}</Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
          {block.caption && <Text>{rich(block.caption, "caption")}</Text>}
        </Flex>
      );
    case "definition":
      return (
        <Flex column gap="sm">
          <Title size="4">{block.term}</Title>
          <Text>{rich(block.text)}</Text>
        </Flex>
      );
    case "callout":
      return (
        <Alert
          className="callout"
          variant={block.variant === "merke" ? "info" : "warning"}
          icon={block.variant === "merke" ? "star" : "info-circle"}
          title={`${block.variant === "merke" ? "Merke" : "Hinweis"}: ${block.title}`}
          description={
            <>
              {block.text && rich(block.text)}
              {block.items && (
                <List as="ordered">
                  {block.items.map((item, i) => (
                    <ListItem key={item}>{rich(item, `items.${i}`)}</ListItem>
                  ))}
                </List>
              )}
            </>
          }
        />
      );
    case "example": {
      const lines = Array.isArray(block.text) ? block.text : [block.text];
      return (
        <Card>
          <Card.Header>
            <Card.Title>Beispiel: {block.title}</Card.Title>
          </Card.Header>
          <Card.Content>
            {lines.map((line, i) => (
              <Text key={line}>{rich(line, `lines.${i}`)}</Text>
            ))}
          </Card.Content>
        </Card>
      );
    }
    case "praxis":
      return (
        <Card>
          <Card.Header>
            <Card.Title>Praxis 2026: {block.title}</Card.Title>
            <Card.Subtitle>Nicht prüfungsrelevant – Zusatzwissen</Card.Subtitle>
          </Card.Header>
          <Card.Content>
            <Text>{rich(block.text)}</Text>
            <Text>
              Quelle: <Link href={block.source.url}>{block.source.label}</Link> (Stand{" "}
              {block.source.date})
            </Text>
          </Card.Content>
        </Card>
      );
  }
}
