<?php
    
    include_once('../general_functions.php');

    $id = $_REQUEST['id'];
    $access_token = $_REQUEST['access_token'];
?>

<!DOCTYPE html>
<html class="no-js" lang="en">
    <head>
        <meta charset="utf-8">
        <meta http-equiv="x-ua-compatible" content="ie=edge">
        <title>Forgot Password </title>
        <meta name="description" content="">
        <meta name="keywords" content="">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        
        <link rel="icon" href="../favicon.ico" type="image/x-icon" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600&display=swap" rel="stylesheet">
        
        <link rel="stylesheet" href="../admin/plugins/bootstrap/dist/css/bootstrap.min.css">
        <link rel="stylesheet" href="../admin/plugins/fontawesome-free/css/all.min.css">
        <link rel="stylesheet" href="../admin/plugins/ionicons/dist/css/ionicons.min.css">
        <link rel="stylesheet" href="../admin/plugins/icon-kit/dist/css/iconkit.min.css">
        <link rel="stylesheet" href="../admin/plugins/perfect-scrollbar/css/perfect-scrollbar.css">
        <link rel="stylesheet" href="../admin/dist/css/theme.min.css">
        <script src="../admin/src/js/vendor/modernizr-2.8.3.min.js"></script>
    </head>

    <body>
        <!--[if lt IE 8]>
            <p class="browserupgrade">You are using an <strong>outdated</strong> browser. Please <a href="http://browsehappy.com/">upgrade your browser</a> to improve your experience.</p>
        <![endif]-->

        <div class="auth-wrapper">
            <div class="container-fluid h-100">
                <div class="row flex-row h-100 bg-white">
                    <div class="col-xl-8 col-lg-6 col-md-5 p-0 d-md-block d-lg-block d-sm-none d-none">
                        <div class="lavalite-bg" style="background-image: url('../img/auth/login-bg.jpg')">
                            <div class="lavalite-overlay"></div>
                        </div>
                    </div>
                    <div class="col-xl-4 col-lg-6 col-md-7 my-auto p-0">
                        <div class="authentication-form mx-auto">
                            <div class="logo-centered">
                                <a href=""><img class="logo-icon" src="../admin/img/icon.png" alt=""></a>
                            </div>
                            <h3>Forgot Password</h3>
                             <?php if(!validatePasswordLink(basename($_SERVER['REQUEST_URI']))){ ?>
                                <p class="text-danger" >Password reset acess token expired.</p>
                             <?php }else{ ?>

                                <p>Set your new password!</p>
                                <div>


                                    <input id="userId" type="hidden" class="form-control" value="<?= $id; ?>" required=""/>
                                    <input id="access_token" type="hidden" class="form-control" value="<?= $access_token ?>" required=""/>

                                   <!--  <div class="form-group">
                                        <input id="oldpassword" type="password" class="form-control" placeholder="Old Password" required="" value="123456">
                                        <i class="ik ik-lock"></i>
                                    </div>  -->
                                    <div class="form-group">
                                        <input id="newpassword" type="password" class="form-control" placeholder="New Password" required="" value="">
                                        <i class="ik ik-lock"></i>
                                    </div>
                                    <div class="form-group">
                                        <input id="confirmpassword" type="password" class="form-control" placeholder="Current Password" required="" value="">
                                        <i class="ik ik-lock"></i>
                                    </div>
                                    <div class="row">
                                        <div class="col text-left">
                                            <span id="error-text"class="text-danger" ></span>
                                            <!-- <label class="custom-control custom-checkbox">
                                                <input type="checkbox" class="custom-control-input" id="item_checkbox" name="item_checkbox" value="option1">
                                                
                                            </label> -->
                                        </div>
                                        
                                    </div>
                                    <div class="sign-btn text-center">
                                        <button id="Submit" class="btn btn-primary">Submit</button>
                                    </div>
                                </div>
                                <div class="register">
                                    <!-- <p>Don't have an account? <a href="register.html">Create an account</a></p> -->
                                </div>
                            <?php }; ?>
                            
                        </div>
                    </div>

                    <!-- Success Modal -->
                    <div id="myModal" class="modal" tabindex="-1" role="dialog" data-backdrop="static" data-keyboard="false">
                      <div class="modal-dialog" role="document">
                        <div class="modal-content">
                          <div class="modal-header">
                            <h5 class="modal-title">WanderTreats</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                              <span aria-hidden="true">&times;</span>
                            </button>
                          </div>
                          <div class="modal-body">
                            <p>Password Successfully Changed.</p>
                          </div>
                          <div class="modal-footer">
                            <!-- <button type="button" class="btn btn-primary">Save changes</button> -->
                            <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <!--End Success Modal -->

                </div>
            </div>
        </div>
        
        <script src="https://code.jquery.com/jquery-3.3.1.min.js"></script>
        <script>window.jQuery || document.write('<script src="../admin/src/js/vendor/jquery-3.3.1.min.js"><\/script>')</script>
        <script src="../admin/plugins/popper.js/dist/umd/popper.min.js"></script>
        <script src="../admin/plugins/bootstrap/dist/js/bootstrap.min.js"></script>
        <script src="../admin/plugins/perfect-scrollbar/dist/perfect-scrollbar.min.js"></script>
        <script src="../admin/plugins/screenfull/dist/screenfull.js"></script>
        <script src="../admin/dist/js/theme.js"></script>

    
        <!-- Google Analytics: change UA-XXXXX-X to be your site's ID. -->
        <script>
            (function(b,o,i,l,e,r){b.GoogleAnalyticsObject=l;b[l]||(b[l]=
            function(){(b[l].q=b[l].q||[]).push(arguments)});b[l].l=+new Date;
            e=o.createElement(i);r=o.getElementsByTagName(i)[0];
            e.src='https://www.google-analytics.com/analytics.js';
            r.parentNode.insertBefore(e,r)}(window,document,'script','ga'));
            ga('create','UA-XXXXX-X','auto');ga('send','pageview');
        </script>

        <script>
          $( document ).ready(function() {

            

            var id = $('#userId').val();
            var access_token = $('#access_token').val();

            $(":input").on("keyup change", function(e) {
                $('#error-text').html("");

                let newpassword = $('#newpassword').val();
                let confirmpassword = $('#confirmpassword').val();
                if( newpassword != confirmpassword){
                    $('#error-text').html("Password doesn't matched.");
                }
            })


            $('#Submit').click(function(){
               
                console.log($('#oldpassword').val());
                console.log($('#newpassword').val());
                console.log($('#confirmpassword').val());

                var oldpassword = "";
                var newpassword = $('#newpassword').val();
                var confirmpassword = $('#confirmpassword').val();

                var str = "?access_token="+access_token+"&id="+id+"&oldpassword="+oldpassword+"&newpassword="+newpassword+"&confirmpassword="+confirmpassword;

                console.log(str);
                validateForms();

                $.ajax({
                    url: "../api_change_password.php"+str,
                    cache: true,
                    contentType: 'application/json; charset=utf-8',
                    type: "GET",
                    data:{
                
                        userType : "User",
                        oldpassword :  "",
                        newpassword : $('#newpassword').val(),
                        confirmpassword : $('#confirmpassword').val()
                       
                    },
                    beforeSend: function() {
                        $("#loaderView").show();
                    },

                    success: function(data) {
                        console.log(data);
                        if(data.action == 0){
                            $('#error-text').html(data.description);
                             console.log(data.description);
                        }else{
                             $('#myModal').modal('show');
                        }
                       
                        setTimeout(function() {
                            $("#loaderView").hide();
                        }, 4000);

                        $('.admin-inputbox-text').each(function(){
                            $(this).val("");
                        });

                       ;
                    },
                    error: function (xhr, ajaxOptions, thrownError) {
                        alert("Error :"+xhr.status);
                        
                    }
                });
            });

             function validateForms() {

                $('.form-control').each(function(){

                    let inputValue = $(this).val();
                    console.log(inputValue);
                    if (inputValue.length == '') {
                        $('#error-text').html("Please complete the required field");
                         


                        // $("#AlertError").show( "d-none" );
                        // $("#AlertError").addClass( "d-block" );
                        // $("#AlertError").html("Please complete the required field. "+this.id);
                        // setTimeout(function() { 
                        //     $("#AlertError").removeClass( "d-block" );
                        //     $("#AlertError").addClass( "d-none" );
                            
                        // }, 5000);
                        throw new Error('controlledError');
                    }

                });
                 
             }


            


          });
        </script>
       
    </body>
</html>
