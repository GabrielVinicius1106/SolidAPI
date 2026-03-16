### SOLID API

- Gympass Style App

## Functional Requirements <!-- What? -->

- [ ] User should be able to *register* 
- [ ] User should be able to *login*

- [ ] User should be able to *get your personal info* 
- [ ] User should be able to *get your number of check-ins*
- [ ] User should be able to *get your check-ins history*
- [ ] User Should be able to *search by nearest gyms*
- [ ] User Should be able to *search gyms by name*
- [ ] User Should be able to *realize a check-in in a gym*
- [ ] Should be able to *validate a user check-in*
- [ ] Should be able to *register a gym*

## Business Rules <!-- How? -->

- [ ] User shouldn't be able to *register with a duplicated email*
- [ ] User shouldn't be able to *realize two check-ins in the same day*
- [ ] User shouldn't be able to *realize a check-in if he isn't close(100m) to the gym*
- [ ] The *check-in can only be validated 20min after created*
- [ ] The *gym can only be registered by admins*

## Not Functional Requirements

- [ ] User's *password* must be *encrypted*
- [ ] The *application data* must be persisted in a *PostgreSQL* Database
- [ ] All *data lists must be paginated with 20 items per page*
- [ ] User should be identified by a *JWT* (JSON Web Token) 

