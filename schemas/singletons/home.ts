import { TbBeach } from "react-icons/tb";
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'home',
  title: 'Urlaub Management',
  type: 'document',
  icon: TbBeach,
  // Uncomment below to have edits publish automatically as you type
  // liveEdit: true,
  fields: [
    defineField({
      name: 'title',
      description: 'This field is the title of your personal website.',
      title: 'Title',
      type: 'string',
      hidden: true,
      // validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'holidays',
      description: `Das Text des Urlaubsinfo. Ein Beispiel ist "Ab TT.MM bis TT.MM". Leer (kein Text) bedeutet kein Urlaub Text`,
      title: 'Urlaub Text',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        subtitle: 'Home',
        title,
      }
    },
  },
})
