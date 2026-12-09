# JavaScript DOM Properties: `innerHTML`, `innerText`, and `textContent`

JavaScript provides three commonly used properties for reading or
changing the content of an HTML element:

1.  `innerHTML`
2.  `innerText`
3.  `textContent`

They may look similar, but they behave differently.

## 1. `innerHTML`

`innerHTML` gets or sets the HTML markup inside an element, including
its tags.

### Example

``` html
<div id="demo">
  Hello <b>World</b>
</div>
```

``` javascript
const element = document.getElementById("demo");

console.log(element.innerHTML);
```

**Output:**

``` html
Hello <b>World</b>
```

You can also insert HTML:

``` javascript
element.innerHTML = "Hello <strong>JavaScript</strong>";
```

The browser interprets the `<strong>` tag and displays **JavaScript** in
bold.

**Use it when:** You intentionally need to insert or retrieve HTML
markup.

**Security note:** Avoid placing untrusted user input directly into
`innerHTML`. It can introduce cross-site scripting (XSS)
vulnerabilities.

## 2. `innerText`

`innerText` gets or sets the rendered, human-readable text inside an
element. When reading, it generally reflects what is visibly rendered
and is affected by CSS and layout.

### Example

``` html
<div id="demo">
  Hello
  <span style="display: none;">Hidden Text</span>
  <b>World</b>
</div>
```

``` javascript
const element = document.getElementById("demo");

console.log(element.innerText);
```

**Typical output:**

``` text
Hello World
```

The hidden text is not included because it is not visibly rendered.

**Use it when:** You need text as it is presented to the user.

## 3. `textContent`

`textContent` gets or sets the text content of an element and its
descendants. It does not interpret HTML tags, and reading it includes
text inside elements that are hidden with CSS.

### Example

``` html
<div id="demo">
  Hello
  <span style="display: none;">Hidden Text</span>
  <b>World</b>
</div>
```

``` javascript
const element = document.getElementById("demo");

console.log(element.textContent);
```

**Output (whitespace may vary):**

``` text
Hello
  Hidden Text
  World
```

You can also insert plain text:

``` javascript
element.textContent = "Hello <strong>JavaScript</strong>";
```

The browser displays the characters `<strong>JavaScript</strong>` as
plain text. It does not create a `<strong>` element.

**Use it when:** You need to read all text or safely insert plain text.

## 4. Comparison

  -----------------------------------------------------------------------
  Feature           `innerHTML`       `innerText`       `textContent`
  ----------------- ----------------- ----------------- -----------------
  Reads HTML tags   Yes               No                No
  as markup                                             

  Reads text        Yes, along with   Yes               Yes
                    markup                              

  Includes          Yes, as markup    Generally no      Yes
  CSS-hidden text                                       
  when reading                                          

  Considers         No                Yes               No
  rendered                                              
  appearance                                            

  Parses inserted   Yes               No                No
  HTML                                                  

  Good choice for   No                Yes               Yes
  inserting plain                                       
  user text                                             
  -----------------------------------------------------------------------

## 5. Quick example: setting content

``` javascript
const element = document.getElementById("demo");

// Parses the string as HTML
element.innerHTML = "<b>Hello</b>";

// Sets rendered text; tags are not parsed
element.innerText = "<b>Hello</b>";

// Sets text content; tags are not parsed
element.textContent = "<b>Hello</b>";
```

-   With `innerHTML`, the browser creates a bold **Hello** element.
-   With `innerText` or `textContent`, the browser displays the literal
    characters `<b>Hello</b>`.

## 6. Which one should you use?

  -----------------------------------------------------------------------
  Requirement                         Recommended property
  ----------------------------------- -----------------------------------
  Insert HTML elements dynamically    `innerHTML` (only with trusted or
                                      safely sanitized HTML)

  Read text as rendered to the user   `innerText`

  Read all text, including hidden     `textContent`
  descendant text                     

  Insert plain text, including        `textContent`
  untrusted user input                
  -----------------------------------------------------------------------

## Interview tip

Remember:

-   **`innerHTML`** = HTML markup and content.
-   **`innerText`** = rendered, visible text.
-   **`textContent`** = text from all descendants, including CSS-hidden
    text.

The key difference between `innerText` and `textContent` is that
`innerText` considers rendered visibility and layout, while
`textContent` reads the text in the DOM without considering CSS
visibility.
