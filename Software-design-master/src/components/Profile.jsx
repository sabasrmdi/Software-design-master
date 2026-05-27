import "./styles/Profile.css"
import image from "../"

const Profile = ({image}) => {
    return(
        <div class='pro-container'>
            <div class="profile-page">
                <form action="" >

                    <div class="header">
                        <button class='edit'>ویرایش</button>
                        <div>
                            <button class="circle"><p id="plus">+</p></button>
                        </div>
                        <div class="edite-photo">
                        <img
                            src={process.env.PUBLIC_URL+"./Image/edite.png"}  width={40} alt="edite-photo" />
                        </div>
        
                        <div class="prof-photo">
                            <img src={process.env.PUBLIC_URL+"./Image/pro.jpg"} width={180} alt="prof-photo" />
                        </div>
                        <h1 class='pro-title'>جزییات حساب کاربری</h1>
                    </div>

                    <div class="form1">
                        <div class="form-group1">
                            <label htmlFor="">ایمیل</label>
                            <input type="email" />
                        </div>

                        <div class="form-group1">
                            <label htmlFor="">شماره تلفن</label>
                            <input type="tel" />
                        </div>

                        <div class="form-group1">
                            <label htmlFor="">نام و نام خانوادگی</label>
                            <input type="text" />
                        </div>
                    </div>


                    <div class="form1-1">

                    <div class="form-group1">
                            <label htmlFor="">وضعیت تاهل</label>
                        </div>

                        <div class="form-group1">
                            <label htmlFor="">جنسیت</label>
                        </div> 

                        <div class="form-group1">
                            <label htmlFor="">تاریخ تولد</label>
                            <input type="date" value="2018-07-22" min="1900-01-01" max="2023-12-31"/>
                        </div>

                    </div>

                    <dir class="location-photo">
                        <img src={process.env.PUBLIC_URL+"./Image/loc.png"} alt="location-photo" width={40}/>
                    </dir>

                    <h2 class='pro-title2' id="location">محل سکونت </h2>

                    <div className="location">
                        <div class="form-group1">
                            <label htmlFor="">استان</label>
                        </div>

                        <div class="form-group1">
                            <label htmlFor="">شهر</label>
                        </div>
                    </div>

                    <h2 class='pro-title2'>تحصیلات</h2>

                    <div class="education1">
                        <div class="form-group1">
                            <label htmlFor="">نام دانشگاه</label>
                            <input type="text" />
                        </div>

                        <div class="form-group1">
                            <label htmlFor="">مقطع تحصیلی</label>
                            <input type="text" />
                        </div>

                        <div class="form-group1">
                            <label htmlFor="">رشته تحصیلی</label>
                            <input type="text" />
                        </div>
                    </div>

                    <div class="checkbox1" id="checkbox1">
                            <label htmlFor="">مشغول به تحصیل هستم</label>
                            <input type="checkbox" />
                    </div>

                    <h2 class='pro-title2'>سابقه شغلی</h2>

                    <div class="checkbox1" id="checkbox2">
                        <label htmlFor="">سابقه شغلی ندارم</label>
                        <input type="checkbox" />
                    </div>

                    <div class="work-experience1">
                        <div class="form-group1">
                            <label htmlFor="">مدت زمان فعالیت</label>
                            <input type="text" />
                        </div>
                        <div class="form-group1">
                            <label htmlFor="">نام سازمان یا شرکت</label>
                            <input type="text" />
                        </div>
                        <div class="form-group1">
                            <label htmlFor="">زمینه فعالیت</label>
                            <input type="text" />
                        </div>
                    </div>
                    <h2 class='pro-title2' id="text">گروه های شغلی مورد علاقه</h2>
                        <div>
                            <textarea class='job-text' name="" id="" cols="110" rows="3"></textarea>
                        </div>
                    <h2 class='pro-title2'>مهارت ها</h2> 
                    <div>
                        <textarea class='job-text' name="" id="" cols="110" rows="3"></textarea>
                    </div> 
                    <button class='info-button'>
                        <a href="/home">ثبت اطلاعات</a>
                    </button>  

                </form>
            </div>
        </div>    
    )
}

export default Profile;