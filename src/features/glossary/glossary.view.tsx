import { useState } from "react";
import type { PraxisSource, SourceRef } from "@/content/course.types";
import { GLOSSARY } from "@/content/glossary.content";
import { formatSource } from "@/content/sources.constants";
import { Flex, Input, Link, Text, Title } from "@/ui";

function GlossarySource({ source }: { source: SourceRef | PraxisSource }) {
  if ("url" in source) {
    return (
      <Text>
        Quelle: <Link href={source.url}>{source.label}</Link> (Stand {source.date}, nicht
        prüfungsrelevant)
      </Text>
    );
  }
  return <Text>{`Quelle: ${formatSource(source)}`}</Text>;
}

/** Searchable glossary of IT-Grundschutz terms and abbreviations. */
export function GlossaryView() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const entries = GLOSSARY.filter(
    (e) => !q || e.term.toLowerCase().includes(q) || e.definition.toLowerCase().includes(q),
  );

  return (
    <Flex column gap="md">
      <Title size="1">Glossar</Title>
      <Input placeholder="z. B. Schutzbedarf oder ISMS" value={query} onChange={setQuery} useClear>
        Begriff oder Abkürzung suchen
      </Input>
      {entries.length === 0 && <Text>Keine Einträge gefunden.</Text>}
      <Flex column gap="xl">
        {entries.map((e) => (
          <Flex column gap="sm" key={e.term}>
            <Title size="2">{e.term}</Title>
            <Text>{e.definition}</Text>
            <GlossarySource source={e.source} />
          </Flex>
        ))}
      </Flex>
    </Flex>
  );
}
