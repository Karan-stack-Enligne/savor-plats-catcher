import SearchIcon from "@mui/icons-material/Search";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import type { FormEvent } from "react";

import { validateCityQuery } from "@/lib/validation";

interface SearchFormProps {
  /** Text to start with, e.g. the search already in the URL. */
  initialQuery: string;
  /** Called with the cleaned-up text when the form is valid. */
  onSearch: (query: string) => void;
}

/** The city search form: one text field, one validation message, one button. */
export function SearchForm({ initialQuery, onSearch }: SearchFormProps) {
  const [query, setQuery] = useState(initialQuery);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = validateCityQuery(query);
    setError(message);
    if (message === null) onSearch(query.trim());
  }

  function handleChange(value: string) {
    setQuery(value);
    // Once a message is showing, re-check on every key so it clears as soon as the text is valid.
    if (error !== null) setError(validateCityQuery(value));
  }

  return (
    <Stack component="form" role="search" noValidate onSubmit={handleSubmit} spacing={1.5}>
      <TextField
        label="City name"
        placeholder="e.g. Montreal"
        value={query}
        onChange={(event) => handleChange(event.target.value)}
        error={error !== null}
        helperText={error ?? "Enter at least 2 letters."}
        fullWidth
        autoComplete="off"
        slotProps={{
          htmlInput: { enterKeyHint: "search", autoCapitalize: "words", maxLength: 80 },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon aria-hidden />
              </InputAdornment>
            ),
          },
        }}
      />
      <Button type="submit" variant="contained" size="large" fullWidth>
        Search
      </Button>
    </Stack>
  );
}
