import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {

    public static void main(String[] args) {

        // exactly 3 threads, threads works like workers
        // threads are reused
        // tasks are queued if all threads are busy
        ExecutorService executorService = Executors.newFixedThreadPool(3);
        
        for (int i = 1; i <= 100; i++) {

            int taskId = i;
            
            // you submit tasks, not creating new threads (reused)
            // the thread pool decides which worker thread executes them
            executorService.submit(() -> {
                System.out.println(
                        "Executing Task " + taskId +
                        " by " + Thread.currentThread().getName());
            });
        }

        executorService.shutdown();
    }
}


// Why use thread pools?
//  Creating threads manually is expensive.
//  Bad approach:
//      new Thread(...)
//      100 times creates 100 threads.
// Thread pools:
//      reuse threads
//      reduce memory usage
//      improve performance
//      control concurrency

// What shutdown() does
//      executorService.shutdown();
// This means:
//      "No more new tasks allowed."
//      But already submitted tasks will continue executing.
// Without shutdown():
// JVM may keep running
// thread pool threads stay alive