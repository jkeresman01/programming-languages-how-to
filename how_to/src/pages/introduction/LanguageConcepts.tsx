import CodeBlock from '../../components/CodeBlock';
import SyntaxTree from '../../components/SyntaxTree';
import PrefixExprTree from '../../components/PrefixExpressionTree';
import ArithmeticTree from '../../components/ArithmeticTree';

export default function LanguageConcepts() {
  return (
    <>
      <h1>Pragmatics, Semantics, Syntax</h1>

      <p>
        Before we design a language we should know what exactly we are
        designing. Linguists have a neat way of splitting any language into
        three layers, and programming languages fit it surprisingly well. Yes,
        the title is in reverse, this is my world, but we'll go through the
        layers in the order that makes sense: syntax, semantics and pragmatics.
      </p>

      <ul>
        <li>
          <strong>Syntax</strong> - the form of programming languages.
        </li>
        <li>
          <strong>Semantics</strong> - the meaning of programming languages.
        </li>
        <li>
          <strong>Pragmatics</strong> - the implementation of programming
          languages.
        </li>
      </ul>

      <h2>Syntax</h2>

      <p>
        Syntax focuses on the concrete notations used to encode programming
        language phrases. Consider a phrase that indicates the sum of the
        product of v and w and the quotient of y and z. Such a phrase can be
        written in many different notations — as a traditional mathematical
        expression:
      </p>

      <CodeBlock language="javascript" code={`vw + y/z`} />

      <p>or as a Lisp parenthesized prefix expression:</p>

      <CodeBlock language="javascript" code={`(+ (* v w) (/ y z))`} />

      <p>
        or as a layout of cells and formulas in a spreadsheet, or as a graphical
        tree:{' '}
      </p>

      <PrefixExprTree />

      <p>
        Although these concrete notations are superficially different, they all
        designate the same abstract phrase structure (the sum of a product and a
        quotient). The syntax of a programming language specifies which concrete
        notations (strings of characters, lines on a page) in the language are
        legal and which tree-shaped abstract phrase structure is denoted by each
        legal notation.
      </p>

      <h2>Semantics</h2>

      <p>
        Semantics specifies the mapping between the structure of a programming
        language phrase and what the phrase means. Such phrases have no inherent
        meaning: their meaning is determined only in the context of a system for
        interpreting their structure. For example, consider the following
        expression tree:
      </p>

      <SyntaxTree />

      <p>
        Suppose we interpret the nodes labeled 4, 2, and 3 as the usual decimal
        notation for numbers, and the nodes labeled + and * as the sum and
        product of the values of their subnodes. Then the root of the tree
        stands for <code>4 + 2 * 3 = 10</code>. But there are many other
        possible meanings for this tree. If * stands for exponentiation rather
        than multiplication, the meaning changes, if the numerals 4, 2, 3 are in
        binary notation, the meaning changes, if odd integers stand for truth
        value true and odd integers stand for truth value false the meaning
        changes. This tree could even represent arbitrary encoding for a
        particular object of interest, such as a person or a book.
      </p>

      <p>
        This example illustrates how a single program phrase can have many
        possible meanings. Semantics describes the relationship between the
        abstract structure of a phrase and its meaning.
      </p>

      <h2>Pragmatics</h2>

      <p>
        Whereas semantics deals with what a phrase means, pragmatics focuses on
        the details of how that meaning is computed. Of particular interest is
        the effective use of various resources, such as time, space, and access
        to shared physical devices (storage devices, network connections, video
        monitors, printers, speakers, etc.). As a simple example of pragmatics,
        consider the evaluation of the following expression tree (under the
        first semantic interpretation described above)
      </p>

      <ArithmeticTree />

      <p>
        Suppose that a and b stand for particular numeric values. Because the
        phrase (+ a b) appears twice, a naive evaluation strategy will compute
        the same sum twice. An alternative strategy is to compute the sum once,
        save the result, and use the saved result the next time the phrase is
        encountered. The alternative strategy does not change the meaning of
        the program, but does change its use of resources; it reduces the number
        of additions performed, but may require extra storage for the saved
        result. Is the alternative strategy better? The answer depends on the
        details of the evaluation model and the relative importance of time and
        space.
      </p>

      <p>
        Another potential improvement in the example involves the phrase (* 2
        3), which always stands for the number 6. If the sample expression is to
        be evaluated many times (for different values of a and b), it may be
        worthwhile to replace (* 2 3) by 6 to avoid unnecessary multiplications.
        Again, this is a purely pragmatic concern that does not change the
        meaning of the expression.{' '}
      </p>

      <p style={{ fontSize: '0.9rem', fontStyle: 'italic', opacity: 0.7 }}>
        &mdash; Franklyn Turbak and David Gifford with Mark Sheldon{' '}
        <em>Design Concepts in Programming Languages</em>
      </p>
    </>
  );
}
