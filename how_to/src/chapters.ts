export interface ChapterPage {
  label: string;
  path: string;
  planned?: boolean;
  description?: string;
}

export const chapters: { title: string; items: ChapterPage[] }[] = [
  {
    title: 'Start here',
    items: [
      { label: 'Preface', path: '/' },
      { label: 'Overview', path: '/introduction/introduction' },
    ],
  },
  {
    title: 'Foundations',
    items: [
      {
        label: 'Language concepts',
        path: '/introduction/language-concepts',
      },
      {
        label: 'Execution models',
        path: '/introduction/interpreters-vs-compilers',
      },
      { label: 'Compiler pipeline', path: '/introduction/phases-of-compiler' },
      { label: 'Grammar & parsing', path: '/options/introduction' },
      { label: 'Implementation options', path: '/introduction/shortcuts' },
      ],
  },
  {
    title: 'Interpreters',
    items: [
      { label: 'Lox basics', path: '/lox/introduction' },
      {
        label: 'Scanning',
        path: '/planned/scanning',
        planned: true,
        description:
          'Turn source characters into tokens, track source locations, and report lexical errors.',
      },
      {
        label: 'Parsing & ASTs',
        path: '/planned/parsing-asts',
        planned: true,
        description:
          'Parse tokens into an abstract syntax tree and connect grammar rules to parser code.',
      },
      {
        label: 'Evaluation',
        path: '/planned/evaluation',
        planned: true,
        description:
          'Evaluate expressions and statements according to the language semantics.',
      },
      {
        label: 'State & control',
        path: '/planned/state-control',
        planned: true,
        description:
          'Add environments, variables, control flow, functions, and runtime errors.',
      },
      {
        label: 'C# interpreter',
        path: '/planned/csharp-interpreter',
        planned: true,
        description:
          'Implement the second interpreter and compare its design with the Java version.',
      },
      ],
  },
  {
    title: 'Transpiler',
    items: [
      {
        label: 'Luapp',
        path: '/planned/luapp',
        planned: true,
        description:
          'Specify Luapp and explain how its class features map onto Lua.',
      },
      {
        label: 'Translation',
        path: '/planned/translation',
        planned: true,
        description:
          'Translate source constructs into target-language code and handle generated-code errors.',
      },
      ],
  },
  {
    title: 'Compiler',
    items: [
      { label: 'Jlang basics', path: '/jlang/introduction' },
      {
        label: 'Front end',
        path: '/planned/compiler-frontend',
        planned: true,
        description:
          'Build the scanner and parser that turn Jlang source into a structured representation.',
      },
      {
        label: 'Types & semantics',
        path: '/planned/types-semantics',
        planned: true,
        description:
          'Resolve names, check types, and report semantic errors before code generation.',
      },
      {
        label: 'IR & lowering',
        path: '/planned/ir-lowering',
        planned: true,
        description:
          'Introduce an intermediate representation and lower language constructs toward the target.',
      },
      {
        label: 'LLVM code generation',
        path: '/planned/llvm-codegen',
        planned: true,
        description:
          'Generate LLVM IR, connect it to the toolchain, and produce executable programs.',
      },
      {
        label: 'Compiler recap',
        path: '/planned/compiler-recap',
        planned: true,
        description:
          'Review the complete compilation path and compare it with the interpreter and transpiler.',
      },
    ],
  },
  {
    title: 'Further reading',
    items: [
      {
        label: 'Optimization & JIT',
        path: '/planned/optimization-jit',
        planned: true,
        description:
          'Explore optimization, bytecode, and just-in-time compilation as follow-on topics.',
      },
      {
        label: 'Build your own',
        path: '/planned/build-your-own',
        planned: true,
        description:
          'Use the techniques from the book to plan and build a small language of your own.',
      },
      {
        label: 'Reference',
        path: '/planned/reference',
        planned: true,
        description:
          'Collect setup instructions, language references, grammar notation, and terminology.',
      },
    ],
  },
];

export const allPages = chapters.flatMap((chapter) => chapter.items);
