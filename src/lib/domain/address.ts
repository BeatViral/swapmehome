export type AddressSuggestion = {
  id: string;
  label: string;
  suburb: string;
  state: string;
  postcode: string;
  propertyId: string;
};

const suggestions: AddressSuggestion[] = [
  {
    id: "address-12-example",
    label: "12 Example Street, Goonellabah NSW 2480",
    suburb: "Goonellabah",
    state: "NSW",
    postcode: "2480",
    propertyId: "domain-mock-12-example-street"
  },
  {
    id: "address-ballina-demo",
    label: "8 River Drive, Ballina NSW 2478",
    suburb: "Ballina",
    state: "NSW",
    postcode: "2478",
    propertyId: "domain-mock-8-river-drive"
  },
  {
    id: "address-alstonville-demo",
    label: "3 Plateau Road, Alstonville NSW 2477",
    suburb: "Alstonville",
    state: "NSW",
    postcode: "2477",
    propertyId: "domain-mock-3-plateau-road"
  }
];

export async function searchAddress(query: string) {
  const normalised = query.trim().toLowerCase();

  if (!normalised) {
    return suggestions.slice(0, 3);
  }

  return suggestions.filter((suggestion) => suggestion.label.toLowerCase().includes(normalised)).slice(0, 5);
}
