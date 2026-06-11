import { defineType, defineField } from "sanity";

export default defineType({
  name: "character",
  title: "Character",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "blockContent",
    }),
    defineField({
      name: "series",
      title: "Series",
      type: "array",
      of: [{ type: "reference", to: [{ type: "series" }] }],
    }),
    defineField({
      name: "abilities",
      title: "Abilities",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "powerLevel", title: "Power Level", type: "number" },
          ],
        },
      ],
    }),
    defineField({
      name: "affiliation",
      title: "Affiliation",
      type: "reference",
      to: [{ type: "organization" }],
    }),
    defineField({
      name: "powerSystem",
      title: "Power System",
      type: "reference",
      to: [{ type: "powerSystem" }],
    }),
    defineField({
      name: "age",
      title: "Age",
      type: "number",
    }),
    defineField({
      name: "aliases",
      title: "Aliases",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "rivals",
      title: "Rivals",
      type: "array",
      of: [{ type: "reference", to: [{ type: "character" }] }],
    }),
    defineField({
      name: "allies",
      title: "Allies",
      type: "array",
      of: [{ type: "reference", to: [{ type: "character" }] }],
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "series.0.title",
      media: "image",
    },
  },
});
