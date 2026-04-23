# Production Promotion Checklist

Use this checklist after preview validation passes and before promoting to production.

## Release readiness

- [ ] Preview deployment URL exists for the PR and is manually verified.
- [ ] CI pipeline is green (`lint`, `test`, `build`).
- [ ] Required environment variables are set in production.
- [ ] Database migrations (if any) were reviewed and tested.
- [ ] Monitoring and alert channels are configured for the release.

## Approval and rollout

- [ ] Product owner approved release scope.
- [ ] Rollback plan documented (previous deployment or revert commit).
- [ ] Release owner assigned.
- [ ] Production deployment executed.
- [ ] Smoke tests passed in production.

## Post-release

- [ ] Key metrics checked (errors, latency, conversion/activation).
- [ ] Follow-up issues filed for anything deferred.
- [ ] Stakeholders notified with release notes and production URL.
