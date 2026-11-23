export const downloadFile = (filename: string, content: string) => {
  const element = document.createElement("a");
  const file = new Blob([content], { type: "image/svg+xml" });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
