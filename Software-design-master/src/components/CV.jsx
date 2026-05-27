import "./styles/CV.css"
import image from "../"
const CV = ({image}) => {

    return (
        <div class='cv-container'>
            <div class='cv-page'>
                <div class='profile-photo'>
                    <img src={process.env.PUBLIC_URL+"./Image/pro.jpg"} width={180} alt="profile-photo" />  
                </div>

                <div class='info'>
                <div class='col1'>
                    <div class='education'>
                        <h2 class='cv-title'>تحصیلات</h2>
                        <div class='item'></div>
                        <div class='item'></div>
                        <div class='item'></div>
                    </div>

                    <div class='work-experience'>
                        <h2 class='cv-title'>سوابق شغلی</h2>
                        <div class='item'></div>
                        <div class='item'></div>
                        <div class='item'></div>
                    </div>
                </div>


                <div class='col2'>
                    <div class='personal-info'>
                        <h2 class='cv-title'>اطلاعات شخصی</h2>
                        <div class='item'></div>
                        <div class='item'></div>
                        <div class='item'></div>
                        <div class='item'></div>
                        <div class='item'></div>
                        <div class='item'></div>
                    </div>

                    <div class='favorite-job'>
                        <h2 class='cv-title'>گروه های شغلی مورد علاقه</h2>
                        <div class='job-item'></div>
                    </div>
                </div>
                </div>

            </div>
        </div>    
    )

}   

export default CV;