import java.util.concurrent.CompletableFuture;

public class Main3 {

    public static void main(String[] args) {

        // supplyAsync() runs the task in a separate thread asynchronously
        // This service simulates fetching device data from an external API/service
        CompletableFuture<String> service1 =
                CompletableFuture.supplyAsync(() -> {

                    // Simulate delay of 2 seconds
                    sleep(2000);

                    // Result returned by async task
                    return "Device Data";
                });

        // Another async service call running in parallel
        // This simulates fetching alert data
        CompletableFuture<String> service2 =
                CompletableFuture.supplyAsync(() -> {

                    // Simulate delay of 1 second
                    sleep(1000);

                    return "Alert Data";
                });

        // allOf() waits for ALL given futures to complete
        // It returns CompletableFuture<Void>
        CompletableFuture<Void> combined =
                CompletableFuture.allOf(service1, service2);

        // thenRun() executes ONLY AFTER all futures are completed
        combined.thenRun(() -> {

            try {

                // get() fetches result from CompletableFuture
                // Since allOf() already completed,
                // these get() calls will return immediately

                System.out.println(service1.get());
                System.out.println(service2.get());

            } catch (Exception e) {
                e.printStackTrace();
            }

            // join() blocks the main thread until everything is finished
        }).join();
    }

    // Utility method to simulate time-consuming operations
    private static void sleep(int millis) {

        try {

            Thread.sleep(millis);

        } catch (InterruptedException e) {

            e.printStackTrace();
        }
    }
}



// supplyAsync() → runs task asynchronously and returns a value.
// CompletableFuture<T> → represents a future result.
// allOf(f1, f2) → waits for ALL futures.
// thenRun() → executes after completion, no input/output.
// get() → retrieves result (checked exception).
// join() → waits for completion (unchecked exception).
// Both services run in parallel, not sequentially.
// Total execution time ≈ 2 seconds, not 3 seconds, because tasks run concurrently.