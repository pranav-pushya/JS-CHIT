function rec() {
    if (n==1) {
        return 1;
    }
    else{
        rec =n*(fact(n-1))
    }
}

// A condition where the function stops calling itself and returns a value. The base case is the exit condition for recursion, the part of the function where it calls itself with a modified smaller input and the problem moves to the base case