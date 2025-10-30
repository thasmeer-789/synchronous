function task1()
{
    console.log("task1 is started");
    
    let start = Date.now();
    let delay = 5000 ; 
    let end = start + delay;

    console.log("task1 is in execution phase"); 
    while(Date.now() <= end)
    {

    }
        console.log("task1 is completed");

};



function task2()
{
    console.log("task2 is started");
    
    let start = Date.now();
    let delay = 3000; 
    let end = start + delay;

    console.log("task2 is in execution phase"); 
    while(Date.now() <= end)
    {

    }
        console.log("task2 is completed");

};



function task3()
{
    console.log("task3 is started");
    
    let start = Date.now();
    let delay = 7000; 
    let end = start + delay;

    console.log("task3 is in execution phase"); 
    while(Date.now() <= end)
    {

    }
        console.log("task3 is completed");

};

task1();
task2();
task3(); 