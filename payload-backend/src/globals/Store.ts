import { GlobalConfig } from 'payload'

export const Store: GlobalConfig = {
  slug: 'store',
  label: 'Store',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
  ],
}
