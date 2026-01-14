$(document).ready(function () {
    console.log("AJAX Ready...");

    $("#btnRegister").click(function(event) {
        event.preventDefault();
        const student_id = $('input[name="student_id"]').val();
        const student_name = $('input[name="student_name"]').val();
        const student_dob = $('input[name="student_dob"]').val();
        const student_gender = $('input[name="student_gender"]:checked').val();
        const student_mobile = $('input[name="student_mobile"]').val();
        const student_email = $('input[name="student_email"]').val();
        const student_state = $('select[name="student_state"]').val();
        const csrfmiddlewaretoken = $('input[name="csrfmiddlewaretoken"]').val();


        console.log("Student ID: ", student_id, " Student Name: ", student_name, " Student DOB: ", student_dob, " Student Gender: ", student_gender, " Student Mobile: ", student_mobile, " Student Email: ", student_email, " Student State: ", student_state);

        $.ajax({
            url: "/add_student/",
            method: "POST",
            data: {
                student_id: student_id,
                student_name: student_name,
                student_dob: student_dob,
                student_gender: student_gender,
                student_mobile: student_mobile,
                student_email: student_email,
                student_state: student_state,
                csrfmiddlewaretoken: csrfmiddlewaretoken
            },

            success: function(response){
                if(response.status === "error"){
                    $("#msg").html(`<div class="alert alert-danger">${response.message}</div>`);
                }

                if(response.status === "success"){
                    $("#msg").html(`<div class="alert alert-success">${response.message}</div>`);
                    if(!response.is_edit)
                        $("#studentForm")[0].reset();
                    }

                    if(response.next_id){
                        $('input[name="student_id"]').val(response.next_id);
                    }

             },

            error: function(){
                alert("Error! Something wrong with AJAX...!");
            }
        });
    });


    $("#btnSearch").click(function(event) {
        event.preventDefault();

        const search_type = $('input[name="search_type"]:checked').val();
        const search_data = $('input[name="search_data"]').val();
        const csrfmiddlewaretoken = $('input[name="csrfmiddlewaretoken"]').val();

        if(!search_type){
            $("#msg").html(`<div class="alert alert-danger">Select Search Type</div>`);
            return
        }

        if(!search_data){
            $("#msg").html(`<div class="alert alert-danger">Enter Search Data</div>`);
            return
        }

        console.log("Search Type: ", search_type, " Search Data: ", search_data);

        $.ajax({
            url:"/search_student/",
            method: "POST",
            data: {
                search_type: search_type,
                search_data: search_data,
                csrfmiddlewaretoken: csrfmiddlewaretoken
            },

            success: function(response){
                $("#result").empty();
                if(response.status === "error"){
                    $("#msg").html(`<div class="alert alert-danger">${response.message}</div>`);
                }

                if(response.status === "success"){
                    $("#msg").html(`<div class="alert alert-success">${response.message}</div>`);

                    const student = response.student
                    const table=`
                        <h3>Student Details</h3>

                        <table class="table">
                        <thead>
                        <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>DOB</th>
                        <th>Gender</th>
                        <th>Mobile</th>
                        <th>Email</th>
                        <th>State</th>
                        <th>Edit</th>
                        <th>Delete</th>

                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>${ student.student_id }</td>
                        <td>${ student.student_name }</td>
                        <td>${ student.student_dob }</td>
                        <td>${ student.student_gender }</td>
                        <td>${ student.student_mobile }</td>
                        <td>${ student.student_email }</td>
                        <td>${ student.student_state }</td>
                        </tr>
      

                        </tbody>

                        </table>
                        `;

                        $("#result").html(table)

                    

                }
            },

            error: function(){
                alert("Error: Something went wrong with AJAX!")
            }
            
        });
    });


    $("#selectName").change(function(){

        const student_id=$(this).val();
        const csrfmiddlewaretoken=$('input[name="csrfmiddlewaretoken"]').val();

        console.log("Student_id", student_id);

        $.ajax({
            url: "/student_details/",
            method: "POST",
            data: {
                student_id: student_id,
                csrfmiddlewaretoken: csrfmiddlewaretoken
            },

            success: function(response){
                if(response.status === "success"){
                    $("#msg").html(`<div class="alert alert-success">${response.message}</div>`);

                    const student = response.student
                    const table=`
                        <h3>Student Details</h3>

                        <table class="table">
                        <thead>
                        <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>DOB</th>
                        <th>Gender</th>
                        <th>Mobile</th>
                        <th>Email</th>
                        <th>State</th>
                        

                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                        <td>${ student.student_id }</td>
                        <td>${ student.student_name }</td>
                        <td>${ student.student_dob }</td>
                        <td>${ student.student_gender }</td>
                        <td>${ student.student_mobile }</td>
                        <td>${ student.student_email }</td>
                        <td>${ student.student_state }</td>
                        </tr>
      

                        </tbody>

                        </table>
                        `;

                        $("#student_details").html(table)

                    

                }
            }



        });



    });


});