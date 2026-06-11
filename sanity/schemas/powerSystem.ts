import { defineType, defineField } from "sanity";

export default defineType({
  name: "powerSystem",
  title: "Power System",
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
      name: "description",
      title: "Description",
      type: "blockContent",
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "image",
    }),
    defineField({
      name: "series",
      title: "Series",
      type: "array",
      of: [{ type: "reference", to: [{ type: "series" }] }],
    }),
    defineField({
      name: "characters",
      title: "Characters",
      type: "array",
      of: [{ type: "reference", to: [{ type: "character" }] }],
    }),
    defineField({
      name: "relatedSystems",
      title: "Related Systems",
      type: "array",
      of: [{ type: "reference", to: [{ type: "powerSystem" }] }],
    }),
    defineField({
      name: "levels",
      title: "Levels / Ranks",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "rank", title: "Rank (Order)", type: "number" },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "name",
      media: "icon",
    },
  },
});
