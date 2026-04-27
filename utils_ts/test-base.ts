import {test as baseTest} from '@playwright/test';
interface TestDataForOrder{
     username: string,
        password: string,
        productName: string
};

export const customTest=baseTest.extend<{testDataForOrder:TestDataForOrder}>(
{
   testDataForOrder: async({},use)=> {
    const data={
        "username": "anshika@gmail.com",
        "password": "Iamking@000",
        "productName": "ZARA COAT 4"
    };
    await use(data);
}
}
);