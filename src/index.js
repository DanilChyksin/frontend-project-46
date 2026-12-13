import fs from "fs";

const genDiff = (filepath1, filepath2, formatName = "stylish") => {
  // здесь будет чтение файлов, построение дерева и форматирование
  try {
    const data1 = JSON.parse(fs.readFileSync(filepath1));
    const data2 = JSON.parse(fs.readFileSync(filepath2));
    console.log(data1, data2);
    console.log("Comparing files:", filepath1, "and", filepath2);
    return "...";
  } catch (error) {}
};
export default genDiff;
