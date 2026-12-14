import fs from "fs";

const genDiff = (filepath1, filepath2, formatName = "stylish") => {
  try {
    let result = "";
    const data1 = JSON.parse(fs.readFileSync(filepath1));
    const data2 = JSON.parse(fs.readFileSync(filepath2));
    for (let key1 in data1) {
      if (Object.hasOwn(data2, key1)) {
        result +=
          data1[key1] === data2[key1]
            ? `\n  ${key1}: ${data1[key1]}`
            : `\n- ${key1}: ${data1[key1]}\n+ ${key1}: ${data2[key1]}`;
      } else {
        for (let key2 in data2) {
          if (!Object.hasOwn(data1, key2)) {
            result += `\n+ ${key2}: ${data2[key2]}`;
          }
        }
        result += `\n- ${key1}: ${data1[key1]}`;
      }
    }
    result = result.slice(1);
    result = result.padStart(result.length + 2, "{\n");
    result = result.padEnd(result.length + 2, "\n}");
    console.log(result);
    return "...";
  } catch (error) {}
};
export default genDiff;
