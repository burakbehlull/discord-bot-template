# Discord Bot Template

### Setup

Install dependencies with `npm install`

Run the bot with `npm start`

### Authority command inside object keys
```json
permissions: {
    enabled: true
    authorities: [],
    user: [],
    roles: []
}
```


### **helpers/components**

| Name              | About                       | values                                                  | Use                                                                                               |
| ----------------- | --------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Button**        | Easy use and ui             | ...                                                     | new Button().add(customId, label, style, emoji, disabled).build()                                 |
| **Modal**         | Register to the system      | customId, title, inputs                                 | new Modal().add(customId, label, props:{ value, paragraph,required,placeholder,max,min,}).build() |
| **TextSelectBox** | Gets the user's information | customId, label, props                                  | new TextSelectBox().add(label, value, description, boxDefault, emoji).build()                     |
| **UserSelectBox** | Fetches the user's bots     | id, placeholder, max, min, disabled, setUsers, addUsers | new UserSelectBox().builD()                                                                       |
