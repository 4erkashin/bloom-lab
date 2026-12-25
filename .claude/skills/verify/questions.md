# Questions for a fresh reader

Read every changed file from the first line to the last, and the code it uses.
Answer each question with the exact lines and what to do about them, or "none".
A general "looks good" is not an answer.

1. **Rename it.** Take each name and each fixed value in the change. If it became something else tomorrow, how many places would need an edit? The good answer is one. A type check that finds the others is only second best.
2. **Say it once.** Is the same fact, or the same few lines, written in two places?
3. **Look for a ready one.** Does the framework, the language or an installed library already do this? Search its docs, not your memory.
4. **Take it out.** What breaks without this line, file, setting or option? If nothing does, it should go.
5. **Read it cold.** Where would a newcomer stop and ask "what is this?" or "why?" Look for vague names, values that seem to come from nowhere, several ideas in one line, and anything used before it is defined.
6. **Drop the comment.** Could a better name, or removing the odd thing, say the same?
7. **Break the promise.** What does the code or its text claim that isn't always true?
