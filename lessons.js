// lessons.js
const LESSONS = [
  {
    id: 1,
    slug: "what-is-html",
    title: "What is HTML?",
    content: `
      <h1>What is HTML?</h1>
      <p>HTML stands for <strong>HyperText Markup Language</strong>. It is the standard language used to create web pages.</p>
      <p>HTML describes the <em>structure</em> of a web page using elements like headings, paragraphs, links, images, and more.</p>
      <h2>Why learn HTML?</h2>
      <ul>
        <li>It's the foundation of all websites.</li>
        <li>You need it before learning CSS and JavaScript.</li>
        <li>It is simple and beginner-friendly.</li>
      </ul>
      <p>In this course, you will learn HTML from scratch using practical examples.</p>
    `
  },
  {
    id: 2,
    slug: "html-page-structure",
    title: "HTML Page Structure",
    content: `
      <h1>HTML Page Structure</h1>
      <p>A basic HTML page has a common structure. Here is a simple example:</p>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;My First Page&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Hello, world!&lt;/h1&gt;
  &lt;/body&gt;
&lt;/html&gt;
      </code></pre>
      <p><strong>&lt;!DOCTYPE html&gt;</strong> tells the browser that this is an HTML5 document.</p>
      <p>The <code>&lt;html&gt;</code> element wraps all the content of the page.</p>
      <p>The <code>&lt;head&gt;</code> contains metadata (like the title), and the <code>&lt;body&gt;</code> contains everything the user sees.</p>
    `
  },
  {
    id: 3,
    slug: "head-and-body",
    title: "Head and Body",
    content: `
      <h1>Head and Body</h1>
      <p>The <code>&lt;head&gt;</code> element contains <em>information about the page</em> but not visible content.</p>
      <p>Examples of things inside <code>&lt;head&gt;</code>:</p>
      <ul>
        <li>&lt;title&gt; – Page title shown in the browser tab</li>
        <li>&lt;meta&gt; – Extra information (charset, description, keywords)</li>
        <li>&lt;link&gt; – Links to CSS files</li>
      </ul>
      <p>The <code>&lt;body&gt;</code> contains the content that appears on the page: text, images, links, etc.</p>
    `
  },
  {
    id: 4,
    slug: "headings-and-paragraphs",
    title: "Headings & Paragraphs",
    content: `
      <h1>Headings & Paragraphs</h1>
      <p>HTML has six levels of headings, from <code>&lt;h1&gt;</code> (most important) to <code>&lt;h6&gt;</code> (least important).</p>
      <pre><code>&lt;h1&gt;Main Title&lt;/h1&gt;
&lt;h2&gt;Section Title&lt;/h2&gt;
&lt;h3&gt;Subsection Title&lt;/h3&gt;
      </code></pre>
      <p>Paragraphs are created with the <code>&lt;p&gt;</code> element:</p>
      <pre><code>&lt;p&gt;This is a paragraph of text.&lt;/p&gt;</code></pre>
      <p>Use headings to structure your content semantically, not just for styling.</p>
    `
  },
  {
    id: 5,
    slug: "links",
    title: "Links",
    content: `
      <h1>Links</h1>
      <p>Links are created using the <code>&lt;a&gt;</code> (anchor) element.</p>
      <pre><code>&lt;a href="https://example.com"&gt;Visit Example&lt;/a&gt;</code></pre>
      <p>The <code>href</code> attribute contains the URL of the page you want to go to.</p>
      <p>You can link to external sites, internal pages, or even parts of the same page.</p>
    `
  },
  {
    id: 6,
    slug: "images",
    title: "Images",
    content: `
      <h1>Images</h1>
      <p>Images are displayed using the <code>&lt;img&gt;</code> tag, which is a self-closing element.</p>
      <pre><code>&lt;img src="cat.jpg" alt="A cute cat"&gt;</code></pre>
      <p>The <code>src</code> attribute points to the image file, and <code>alt</code> provides alternative text for screen readers or if the image fails to load.</p>
    `
  },
  {
    id: 7,
    slug: "lists",
    title: "Lists",
    content: `
      <h1>Lists</h1>
      <p>There are two main types of lists: ordered and unordered.</p>
      <pre><code>&lt;ul&gt;
  &lt;li&gt;Milk&lt;/li&gt;
  &lt;li&gt;Bread&lt;/li&gt;
&lt;/ul&gt;

&lt;ol&gt;
  &lt;li&gt;First&lt;/li&gt;
  &lt;li&gt;Second&lt;/li&gt;
&lt;/ol&gt;
      </code></pre>
      <p><code>&lt;ul&gt;</code> creates a bullet list, and <code>&lt;ol&gt;</code> creates a numbered list.</p>
    `
  },
  {
    id: 8,
    slug: "forms",
    title: "Forms",
    content: `
      <h1>Forms</h1>
      <p>Forms allow users to send information.</p>
      <pre><code>&lt;form&gt;
  &lt;label&gt;Name:
    &lt;input type="text" name="name"&gt;
  &lt;/label&gt;
  &lt;button type="submit"&gt;Submit&lt;/button&gt;
&lt;/form&gt;
      </code></pre>
      <p>There are many input types: <code>text</code>, <code>email</code>, <code>password</code>, <code>number</code>, and more.</p>
    `
  },
  {
    id: 9,
    slug: "semantic-elements",
    title: "Semantic Elements",
    content: `
      <h1>Semantic Elements</h1>
      <p>Semantic elements describe their meaning: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code>, etc.</p>
      <p>They help with accessibility and SEO.</p>
      <pre><code>&lt;header&gt;...&lt;/header&gt;
&lt;main&gt;
  &lt;article&gt;...&lt;/article&gt;
&lt;/main&gt;
&lt;footer&gt;...&lt;/footer&gt;
      </code></pre>
    `
  },
  {
    id: 10,
    slug: "final-project",
    title: "Final Project",
    content: `
      <h1>Final Project</h1>
      <p>For your final project, create a complete HTML page that includes:</p>
      <ul>
        <li>A proper HTML structure</li>
        <li>Headings and paragraphs</li>
        <li>At least one link</li>
        <li>At least one image</li>
        <li>A list</li>
        <li>A form</li>
        <li>Semantic layout (header, main, footer)</li>
      </ul>
      <p>Once you're done and you've completed all lessons, you can generate your certificate on the Certificate tab.</p>
    `
  }
];
