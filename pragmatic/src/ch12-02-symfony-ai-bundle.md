# Symfony: The AI Bundle

**With Symfony's AI Bundle, you configure the agent in YAML and inject it, so your business logic does not depend on a model provider.**

```bash
composer require symfony/ai-bundle
```

```yaml
# config/packages/ai.yaml
ai:
  platform:
    anthropic:
      api_key: '%env(ANTHROPIC_API_KEY)%'
  agent:
    support_assistant:
      model: 'claude-sonnet'
      system_prompt: 'You are a concise, friendly support assistant.'
```

```php
final class TicketSummaryController
{
    public function __construct(private AgentInterface $supportAssistant) {}

    public function summarize(Ticket $ticket): Response
    {
        $result = $this->supportAssistant->call(
            new UserMessage("Summarize this ticket:\n\n{$ticket->getBody()}"),
        );

        return new JsonResponse(['summary' => $result->getContent()]);
    }
}
```

To change the model or provider, edit the YAML. In tests (see [Shipping Tests and Checks](ch14-02-symfony-phpunit-phpstan-rector.md)), you can substitute a fake agent so that you never call a real API.

## When to reach for this

A Symfony project adding an AI feature, where consistency with the app's configuration and dependency injection matters, or where the team wants an easy way to swap providers or mock the call in tests.

## When it's the wrong fit

A tiny script or a non-Symfony project. Call the provider's HTTP API with [Guzzle](ch02-02-guzzle-http-client.md) instead.

> **Under the hood:** The bundle uses ordinary dependency injection for `AgentInterface`: Symfony's service container hands your controller whatever concrete agent implementation is configured, the same mechanism it uses to inject a database connection or a logger.
