"use client";

import { useState } from "react";
import { Button, Container, Heading, HStack, Stack, Text, Wrap } from "@chakra-ui/react";
import { EntryGrid } from "@/components/EntryCard";
import { Kicker } from "@/components/primitives";
import { getProjects } from "@/data/portfolio";
import { useLocale } from "@/i18n/provider";

export function ProjectsView() {
  const { locale, t } = useLocale();
  const allProjects = getProjects(locale);
  const [active, setActive] = useState<string | null>(null);

  const allTags = Array.from(new Set(allProjects.flatMap((p) => p.stack))).sort();
  const filtered = active ? allProjects.filter((p) => p.stack.includes(active)) : allProjects;

  return (
    <Container maxW="3xl" py={{ base: "12", md: "16" }}>
      <Stack gap="3" mb="10" maxW="2xl">
        <Kicker as="h1">{t.projectsPage.kicker}</Kicker>
        <Heading size={{ base: "3xl", md: "4xl" }} letterSpacing="tighter">
          {t.projectsPage.title}
        </Heading>
        <Text color="fg.muted" fontSize={{ base: "md", md: "lg" }} lineHeight="1.6">
          {t.projectsPage.intro}
        </Text>
      </Stack>

      <Wrap gap="2" mb="8">
        <Button
          size="sm"
          variant={active === null ? "solid" : "outline"}
          colorPalette={active === null ? "blue" : "gray"}
          onClick={() => setActive(null)}
          fontFamily="mono"
          fontWeight="normal"
          textTransform="none"
        >
          All
        </Button>
        {allTags.map((tag) => (
          <Button
            key={tag}
            size="sm"
            variant={active === tag ? "solid" : "outline"}
            colorPalette={active === tag ? "blue" : "gray"}
            onClick={() => setActive(active === tag ? null : tag)}
            fontFamily="mono"
            fontWeight="normal"
            textTransform="none"
          >
            {tag}
          </Button>
        ))}
      </Wrap>

      <EntryGrid entries={filtered} />
    </Container>
  );
}
