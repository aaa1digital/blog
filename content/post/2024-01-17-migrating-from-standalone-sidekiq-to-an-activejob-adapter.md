---
title: Migrating from Standalone Sidekiq to an ActiveJob Adapter
slug: migrating-from-standalone-sidekiq-to-an-activejob-adapter
summary: ''
date: '2024-01-17T00:00:00+00:00'
tags:
- sidekiq
- activejob
- ruby
- rails
atUri: "at://did:plc:zxe32ewap4um43mnonba4fyx/site.standard.document/3mrcks4abrl2k"
---

I paired on this problem with my coworker [Hannah Yeates](https://www.linkedin.com/in/hannah-yeates/). The examples below are from this pairing session. Thanks for working on this together, Hannah!

* * *

I am working on a project right now that uses Sidekiq without the ActiveJob adapter. This means that our Sidekiq jobs look something like this:

```rb
class ExampleWorker
  include Sidekiq::Worker

  def perform(arg)
    puts "Hello, the arg was #{arg}"
  end
end
```

And we call them like this:

```rb
ExampleWorker.perform_async("a nice arg")
```

And in dev they'll execute like this:

```rb
2024-01-17T15:05:31.455Z pid=45599 tid=18gj
  class=TestWorker 
  jid=8d32dcd88b1de2ed3a5419eb 
  INFO: start
Hello, the arg was foo
```

However, we want to switch over to [GoodJob](https://github.com/bensheldon/good_job) so that we have a transactionally safe background job processor. Our steps for doing this are:

1. Set up Sidekiq as an ActiveJob adapter instead of using Sidekiq on its own.
2. Install GoodJob and replace Sidekiq with GoodJob.
3. Run Sidekiq and GoodJob in parallel so that Sidekiq finishes all the work in Redis.
4. Shut down Sidekiq and remove it from the application code.

This post is about step 1, making Sidekiq the ActiveJob adapter instead of using it on its own.

## Step 1 : Configure ActiveJob

Our first step is to configure the application to use Sidekiq for ActiveJob

```rb
# in application.rb
config.active_job.queue_adapter = :sidekiq
```

Then we created an empty `ApplicationJob` (more on this later).

```rb
# application_job.rb
class ApplicationJob < ActiveJob::Base
  # leave this empty for now
end
```

## Step 2: Convert Workers to ApplicationJob

Next we updated our jobs to inherit from application job:

```rb
class ExampleWorker < ApplicationJob # Add this
  # remove this: include Sidekiq::Worker

  # The rest of the code remains the same
end
```

And finally, we changed all our method calls from `ExampleWorker.perform_async("a nice arg")` to `ExampleWorker.perform_later("a nice arg")`.

## Step 3: See What Breaks

So far, so good! Next, we had a question: What happens when a job is enqueued by Sidekiq but processed by ActiveJob? To emulate this we:

1. Booted a Rails console locally.
2. Use the original code to enqueue a job.
3. Modify the worker to use `ApplicationJob`. 
4. Boot Sidekiq locally and see what errors we get.

In the real world, this would happen when the new code is deployed and there are jobs in the queue that were put there by Sidekiq. Here's the first error we got:

```
WARN: NoMethodError: undefined method `jid=' for #<TestWorker:...>
```

We resolved this by creating an alias to `ActiveJob`'s `provider_job_id=` and tested again. In the end we had three `NoMethodError` messages to resolve. We updated our `ApplicationJob` to respond to those methods.

```
class ApplicationJob
  def jid=(arg)
    provider_job_id = arg
  end

  def jid
    provider_job_id
  end

  def bid=(arg);
    # We are lucky to not need batching, so we let this return `nil`
  end
end
```

## Wrapping Up

Making the switch to `ActiveJob` was easier than we expected. We now have a backwards compatible way of moving from standalone Sidekiq to ActiveJob. Our next step is to swap out Sidekiq for GoodJob.

If you are planning on using GoodJob, or Solid Queue, check out this article on making the switch once you're using ActiveJob:

[Migrating from Sidekiq to Solid Queue | Kyle Keesling](https://kylekeesling.com/posts/2024/01/migrating-from-sidekiq-to-solid-queue)
