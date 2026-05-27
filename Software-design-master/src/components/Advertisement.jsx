import "./styles/Advertisement.css"

const Advertisement = () => {
    return(
        <div class='container'>
            <div class="advertisement-page">
                <form action="">
                    <h1 class='advertisement-title'>ثبت آگهی استخدام</h1>
                    <div class="form">

                        <div class="form-group">
                            <label for="">مزایا و حقوق</label>
                            <input type="text" />
                        </div>

                        <div class="form-group">
                            <label for="">روز و ساعت کاری</label>
                            <input type="text" />
                        </div>
                        <div class="form-group">
                            <label for="">عنوان آگهی</label>
                            <input type="text" />
                        </div>
                    </div>
                    <h2 class="Conditions-h2">شرایط استخدام</h2>
                    <div class="Conditions">
                        <div class="Conditions-group">
                            <label for=""> جنسیت</label>
                            <input type="text" />
                        </div>

                        <div class="Conditions-group">
                            <label for="">تحصیلات</label>
                            <input type="text" class="input1" />
                        </div>

                        <div class="Conditions-group">
                            <label for="">مهارت ها</label>
                            <input type="text" class="input1" />
                        </div>
                    </div>
                    <h2 class="Description_h2">توضیحات بیشتر درباره ی شغل</h2>
                    <div>
                        <textarea class='description-text' cols="60" rows="7"></textarea>
                    </div>
                    <button class="share-button">
                        <a href="">اشتراک گذاری</a>
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Advertisement;