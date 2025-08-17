// fieldsConfig.js
export const QueryType = {
    Exact: "exact",
    Multiple: "in",
    DateRange: "daterange",
  };
  
  export const FieldType = {
    String: "string",
    Number: "number",
    Boolean: "boolean",
    MultiSelect: "multi-select",
    DateRange: "daterange",
  };
  
  export const fieldsConfig = {
    status: {
      key: "status",
      label: "Status",
      queryTypes: [QueryType.Exact, QueryType.Multiple],
      fieldType: FieldType.MultiSelect,
      defaultValue: [],
      quick: true,
      options: [
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
        { label: "Pending", value: "pending" },
      ],
    },
    unit_type: {
      key: "unit_type",
      label: "Unit Type",
      queryTypes: [QueryType.Exact, QueryType.Multiple],
      fieldType: FieldType.MultiSelect,
      defaultValue: [],
      quick: true,
      options: [
        { label: "Warehouse", value: "warehouse" },
        { label: "Store", value: "store" },
        { label: "Hub", value: "hub" },
      ],
    },
    created_at: {
      key: "created_at",
      label: "Created At",
      queryTypes: [QueryType.Exact, QueryType.DateRange],
      fieldType: FieldType.DateRange,
      defaultValue: "",
      quick: true,
    },
    can_hold_inventory: {
      key: "can_hold_inventory",
      label: "Can Hold Inventory",
      queryTypes: [QueryType.Exact],
      fieldType: FieldType.Boolean,
      defaultValue: false,
      quick: false,
    },
    name: {
      key: "name",
      label: "Name",
      queryTypes: [QueryType.Contains, QueryType.Exact],
      fieldType: FieldType.String,
      defaultValue: "",
      quick: false,
    },
    limit: {
      key: "limit",
      label: "Limit",
      queryTypes: [QueryType.Exact],
      fieldType: FieldType.Number,
      defaultValue: "",
      quick: false,
    },
  };
  