const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const processFile = async () => {
    try {
        console.log("Upload...");

        await wait(2000);

        console.log("Connect to DataBase");

        await wait(3000);

        console.log("Done");

    } catch (error) {
        console.log(error);
    }
};

processFile();