// === schema.js ===
function getToolSchema() {
  return [
    {
      name: 'add_guest_entry',
      description: 'Add a new entry to the guestbook',
      parameters: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Name of the guest' },
          message: { type: 'string', description: 'Message from the guest' }
        },
        required: ['name', 'message']
      }
    },
    {
      name: 'list_guest_entries',
      description: 'List all guestbook entries',
      parameters: {
        type: 'object',
        properties: {}
      }
    }
  ];
}

module.exports = { getToolSchema };