export const getRandomNumber = async (): Promise<number> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(Math.floor(Math.random() * 100) + 1);
    }, 500);
  });
};
