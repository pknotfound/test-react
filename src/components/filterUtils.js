// filterUtils.js
import { QueryType, FieldType } from "./fieldsConfig";

export function buildFilter(active) {
  const params = [];
  active.forEach((f) => {
    if (f.selectedQueryType === QueryType.DateRange) {
      const v = f.value || {};
      if (v.gte) params.push(`${f.key}__gte=${v.gte}`);
      if (v.lte) params.push(`${f.key}__lte=${v.lte}`);
      return;
    }
    if (Array.isArray(f.value)) {
      if (f.value.length) params.push(`${f.key}__in=${f.value.join(",")}`);
      return;
    }
    if (f.fieldType === FieldType.Boolean) {
      params.push(`${f.key}=${!!f.value}`);
      return;
    }
    if (f.value !== "" && f.value != null) {
      params.push(`${f.key}=${f.value}`);
    }
  });
  return params;
}

export function convertFilterListToObject(strs) {
  const obj = {};
  strs.forEach((s) => {
    const [k, v] = s.split("=");
    obj[k] = v;
  });
  return obj;
}

export function upsert(list, item) {
  const idx = list.findIndex((x) => x.key === item.key);
  if (idx >= 0) {
    const copy = [...list];
    copy[idx] = item;
    return copy;
  }
  return [...list, item];
}

export function upsertMany(list, items) {
  return items.reduce((acc, it) => upsert(acc, it), list);
}
