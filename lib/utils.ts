export { cn } from 'cn';

export const htmlStringToArray = (htmlString: string): string[] => {
  const splitHtmlString = htmlString.split('><');

  if (splitHtmlString.length === 1) return splitHtmlString;

  splitHtmlString.map((item, index) => {
    if (index === 0) {
      splitHtmlString[index] = item += '>';
    } else if (index === splitHtmlString.length - 1) {
      splitHtmlString[index] = '<' + item;
    } else {
      splitHtmlString[index] = '  <' + item + '>';
    }
  });
  return splitHtmlString;
};
