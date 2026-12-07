const db = require("../../db/connection");


exports.createLookupRef = (data, currentKey, targetKey) => {
  const ref = {}
  data.forEach((datum) => {
    const currentValue = datum[currentKey]
    ref[currentValue] = datum[targetKey]
  })
  return ref
}


exports.convertTimestampToDate = (input) => {
  if (input.created_at !== undefined) {
    return {...input, created_at: new Date(input.created_at)}
  }
  return {...input};
};
