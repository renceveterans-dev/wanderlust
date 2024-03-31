const { createApp } = Vue

var app = createApp({
    created() {

    },
    mounted() {
        initializeInputs();
    },
    methods: {
        login (){
           
            this.credentials = {};
            this.credentials.username = this.username;
            this.credentials.password = this.password;
            this.credentials.passcode = this.passcode;
            this.credentials.data = {
                browserVersion : navigator.appVersion,
                browserLanguage : navigator.language,
                platform : navigator.platform 
            }

            console.log(this.credentials);
            this.processLogin();
        },
        async processLogin(){

            let data = JSON.stringify(this.credentials);
            await axios('https://tours.wanderlustphtravel.com/admin/rest/api_login.php', {
                method: 'POST',
                mode: 'no-cors',
                data: data
            }).then((response) => {
                console.log(response.data.data);

                if(response.data.data == 0){
                    if(response.data.input_name == "username"){
                        this.isUsernameError = true;
                        $("#username").addClass("is-invalid");
                    }
                    if(response.data.input_name == "username"){
                        this.isPasswordError = true;
                        $("#password").addClass("is-invalid");
                    }
                }else{
                    this.session = new Session();
                    this.session.set('session', response.data.data[0]);
                    console.log(this.session.get('session'));
                }

            }).catch((e) => {
                console.log(e);
            });
        },
        isClassError(inputError){
            if(inputError){
                return "is-invalid"
            }
        }
     },
    data() {
        return {
            systemId: null,
            systemData: null,
            siteId: null,
            username: '',
            password: '',
            passcode: '',
            credentials: null,
            isUsernameError: false,
            isPasswordError: false,
            session: null,
        }
    },
    components: {

    }
});


function initializeInputs(){

    $('.required').each(function(index,data) {
        var element = $(this);
        element.keydown(function(){
             if (element.hasClass("is-invalid")) {
                 element.removeClass("is-invalid");
             }
        });
    });

}


const loginModule = (() => {

    function getAllPlaceAttractions() {
           
    }

    return {

    }
})();
