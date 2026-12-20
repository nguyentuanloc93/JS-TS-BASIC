class PlaywrightHelper{
    constructor(page){
        this.page=page;
    }

    clickElement(locator){
        //xử lý click element
        sleep(1000);
        this.page.locator.click();
    }

    getText(locator){
        //xử lý text
    }

    fillInput(locator,text){
        sleep(1000);
        this.page.locator(locator).fill(text);
    }
}

const PlaywrightHelper=new PlaywrightHelper(page);
PlaywrightHelper.clickElement("button Login");