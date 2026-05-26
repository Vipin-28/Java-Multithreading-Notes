import java.util.concurrent.CompletableFuture;

public class Main2 {
    public static void main(String[] args) {
        CompletableFuture<String> future =
                CompletableFuture.supplyAsync(() -> {
                    return "Hello";
                });

        future.thenApply(result -> result + " Java")
              .thenAccept(System.out::println);

        // Prevent main thread from exiting
        future.join();
    }
}



// CompletableFuture was introduced in Java 8.
// Implements Future and CompletionStage
// It solves all limitations of Future.


// It supports:

// Async programming
// Non-blocking operations
// Callbacks
// Chaining
// Combining tasks
// Exception handling
// Parallel execution


// Future vs CompletableFuture
// Feature	            Future	CompletableFuture
// Introduced	        Java 5	Java 8
// Blocking	            Yes	    Mostly Non-blocking
// Chaining	            ❌	    ✅
// Callbacks	        ❌	    ✅
// Combine Tasks	    ❌	    ✅
// Exception Handling	Poor	Powerful
// Manual Completion	❌	    ✅
// Functional Style	    ❌	    ✅

////////// CompletableFuture enables asynchronous, non-blocking, functional-style programming in Java.

/////////common methods of CompletableFuture

// 1. runAsync()
//      Runs task asynchronously.
//      No return value.
// CompletableFuture.runAsync(() -> {
//     System.out.println("Running...");
// });
// Equivalent to:  Runnable

// 2. supplyAsync()
// Runs async task and returns value.
// CompletableFuture<String> future =
//         CompletableFuture.supplyAsync(() -> "Java");
// Equivalent to:  Supplier<T>

// 3. thenApply()
//      Transforms result.
// future.thenApply(data -> data.toUpperCase());
// Like:  map() in streams

// 4. thenAccept()
//      Consumes result.
//      No return value.
// future.thenAccept(System.out::println);

// Equivalent to:  Consumer<T>

// 5. thenRun()
//      Runs task after completion.
//      No input, no output.
// future.thenRun(() -> {
//     System.out.println("Done");
// });


// 6. thenCompose()
// Used for dependent async calls.
// Like flatMap().

// Example
// CompletableFuture<String> future =
//         CompletableFuture.supplyAsync(() -> "Java")
//             .thenCompose(data ->
//                 CompletableFuture.supplyAsync(() -> data + " Backend"));

// 7. thenCombine()
// Combines two independent futures.
// future1.thenCombine(future2,
//         (a, b) -> a + b);

// 8. allOf()
//      Wait for ALL futures.
// CompletableFuture.allOf(f1, f2, f3);

// 9. anyOf()
//      Wait for FIRST completed future.
// CompletableFuture.anyOf(f1, f2);

// 10. Exception Handling
// exceptionally()
// future.exceptionally(ex -> {
//     return "Default Value";
// });

// handle()
// Handles both success and failure.
// future.handle((result, ex) -> {
//     if (ex != null)
//         return "Error";
//     return result;
// });