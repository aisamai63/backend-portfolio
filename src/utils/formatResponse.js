function toResponse(doc) {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : { ...doc };
  obj.id = obj._id;
  delete obj._id;
  delete obj.__v;
  delete obj.password;
  return obj;
}

function toResponseArray(docs) {
  return docs.map((d) => toResponse(d));
}

module.exports = { toResponse, toResponseArray };
