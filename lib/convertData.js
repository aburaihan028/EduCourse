export const replaceMongoIdInArray = (arry) => {
  return arry.map(({ _id, ...array }) => ({
    id: _id.toString(),
    ...array,
  }));
};

export const replaceMongoIdInObject = (obj) => {
  if (!obj) return null;

  const { _id, ...rest } = obj;
  return {
    id: _id.toString(),
    ...rest,
  };
};
