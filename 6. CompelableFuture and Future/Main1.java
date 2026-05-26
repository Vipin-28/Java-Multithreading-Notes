import java.util.concurrent.*;

public class Main1 {

    public static void main(String[] args) throws Exception {

        ExecutorService executor = Executors.newFixedThreadPool(2);

        // submit() returns Future
        Future<String> future = executor.submit(() -> {

            Thread.sleep(2000);

            return "Task Completed";
        });

        System.out.println("Task submitted...");

        // get() blocks until result is available
        String result = future.get();

        System.out.println(result);

        executor.shutdown();
    }
}

// Future is an interface that represents the result of an asynchronous computation. 
// It provides methods to check if the computation is complete, to wait for its completion, 
// and to retrieve the result of the computation. Future is a way to handle asynchronous tasks without blocking 
// the main thread immediately, but it still has limitations that CompletableFuture addresses.


//  Important Methods in Future
//      Method	Purpose
//      get()	Wait and get result
//      get(timeout)	Wait limited time
//      isDone()	Check task completed?
//      cancel()	Cancel task
//      isCancelled()	Check cancelled?


// Problems with Future
//      Future is very limited.
// ❌ Problems
//  1. Blocking
//      future.get(); // blocks thread
//      Main thread waits.
//  2. No Chaining
//      Cannot do:
//      result -> process -> save -> notify
//  3. No Combination
//      Cannot easily combine multiple futures.
//  4. No Callback Support
//      Cannot say:
//     "When task completes, automatically run this."