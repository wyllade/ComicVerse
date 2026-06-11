import type { StructureBuilder } from "sanity/structure";

export const deskStructure = (S: StructureBuilder) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Series")
        .schemaType("series")
        .child(S.documentTypeList("series").title("Series")),
      S.listItem()
        .title("Characters")
        .schemaType("character")
        .child(S.documentTypeList("character").title("Characters")),
      S.listItem()
        .title("Power Systems")
        .schemaType("powerSystem")
        .child(S.documentTypeList("powerSystem").title("Power Systems")),
      S.divider(),
      S.listItem()
        .title("Authors")
        .schemaType("author")
        .child(S.documentTypeList("author").title("Authors")),
      S.listItem()
        .title("Publishers")
        .schemaType("publisher")
        .child(S.documentTypeList("publisher").title("Publishers")),
      S.divider(),
      S.listItem()
        .title("Genres")
        .schemaType("genre")
        .child(S.documentTypeList("genre").title("Genres")),
      S.listItem()
        .title("Tags")
        .schemaType("tag")
        .child(S.documentTypeList("tag").title("Tags")),
      S.divider(),
      S.listItem()
        .title("Story Arcs")
        .schemaType("arc")
        .child(S.documentTypeList("arc").title("Story Arcs")),
      S.listItem()
        .title("Organizations")
        .schemaType("organization")
        .child(S.documentTypeList("organization").title("Organizations")),
      S.divider(),
      S.listItem()
        .title("SEO Pages")
        .schemaType("seoPage")
        .child(S.documentTypeList("seoPage").title("SEO Pages")),
    ]);
