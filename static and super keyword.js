class MyClass{
    function1(){
        console.log('Hello From Function1');
    }
    function2(){
        console.log('Hello From Function2');
    }
    static method(){
        console.log("Monayam Hossain");
    }
}

MyClass.method();

class Myclass2 extends MyClass{
    function3(){
        super.function1();
        super.function2();
        console.log('Hello From Function3');
    }
}

var obj = new Myclass2;
obj.function3();