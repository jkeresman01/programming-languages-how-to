import Callout from '../../components/Callout';
import CodeBlock from '../../components/CodeBlock';
import ParseTree from '../../components/ParseTree';
import PrecedenceDiagram from '../../components/Precedence';

export default function Jargon() {
  return (
    <>
      <h1>Jargon</h1>

      <p>
        Science is the pursuit of things we don't know yet. Engineering is
        applying known techniques to problems, known and unknown alike. In
        practice, that often means doing the crappy thing first: take the naive
        approach, get it working, listen to what it tells you and iterate. Each
        round improves the solution and grows your toolbox.
      </p>

      <p>
        The trick is balancing understanding against productivity. If you never
        dig deeper, you'll make wrong decisions. If you always dig deeper,
        you'll never ship anything. This chapter is a deliberate stop to dig:
        the handful of ideas we need before we write a single line of our own
        language.
      </p>

      <h2>A game with two kinds of pieces</h2>

      <p>
        The easiest way to understand a context-free grammar is to treat it as a
        game. The rules, called <strong>productions</strong>, tell you how one
        thing can be rewritten as other things. Each production has a head (its
        name) and a body (what it turns into). The pieces in a body come in just
        two flavors:
      </p>

      <p>
        A <strong>terminal</strong> is a piece that stays put. In a syntactic
        grammar the terminals are tokens from the scanner, such as{' '}
        <code>if</code> or <code>1234</code>. They are called terminals because
        they're end points: the game goes no further, you just produce that
        symbol.
      </p>

      <p>
        A <strong>nonterminal</strong> is a piece that moves. It's a named
        reference to another rule, and it means <strong>play</strong> that rule
        and drop in whatever it produces.
      </p>

      <CodeBlock language="awk" code={`A -> B C D ...`} />

      <p>
        Read that as "any A may be rewritten as B C D". A is a nonterminal, so
        it can keep expanding. B, C and D may be nonterminals too, including A
        itself, or terminals that end the line.
      </p>

      <p>
        Here is a grammar for sentences like "the boy walks slowly" and "the
        girl runs very quickly". Uppercase names are nonterminals, lowercase
        names are terminals.
      </p>

      <CodeBlock
        language="awk"
        code={`Sentence -> Nounphrase Verbphrase
Nounphrase -> the boy
Nounphrase -> the girl
Verbphrase -> Verb Modlist Adverb
Verb -> runs
Verb -> walks
Modlist ->
Modlist -> very Modlist
Adverb -> quickly
Adverb -> slowly
        `}
      />

      <p>
        The productions generate sentences for nonterminals as follows. Suppose
        <code>Sentence</code> is the starting nonterminal. Choose a production
        with that nonterminal on the left-hand side:
      </p>

      <CodeBlock language="awk" code={`Sentence -> Nounphrase Verbphrase`} />

      <p>
        {' '}
        Next pick any nonterminal from the right-hand side, for example{' '}
        <code>Nounphrase</code>, and rewrite it with any of the productions for
        which it is the left side:{' '}
      </p>

      <CodeBlock
        language="awk"
        code={`Sentence -> Nounphrase Verbphrase
         -> the girl Verbphrase`}
      />

      <p>
        Only <code>Verbphrase</code> is left to move, so we rewrite that:
      </p>

      <CodeBlock
        language="awk"
        code={`Sentence -> Nounphrase Verbphrase
         -> the girl Verbphrase
         -> the girl Verb Modlist Adverb`}
      />

      <p>
        Keep going until every piece is a terminal. Watch <code>Modlist</code>:
        it can produce <code>very Modlist</code> as many times as it likes
        before it finally rewrites itself into nothing. That is recursion doing
        what it does best, producing unbounded output from a finite rule.
      </p>

      <CodeBlock
        language="awk"
        code={`Sentence -> Nounphrase Verbphrase
         -> the girl Verbphrase
         -> the girl Verb Modlist Adverb
         -> the girl runs Modlist Adverb
         -> the girl runs very Modlist Adverb
         -> the girl runs very very Modlist Adverb
         -> the girl runs very very Adverb
         -> the girl runs very very quickly
`}
      />

      <p>
        A string produced this way is called a <strong>derivation</strong>,
        because it was <i>derived</i> from the rules. If you'd like to play
        without doing the clicking, here is a small AWK program that does it for
        you. Save the productions in a file called <code>grammar</code>, then
        run <code>echo Sentence | awk -f gen.awk</code>.
      </p>

      <CodeBlock
        language="awk"
        code={`BEGIN {                                          # Read rules from grammar file
    srand()
    while ((getline < "grammar") > 0) {
        if ($2 == "->") {
            i = ++lhs[$1]                        # Count productions for this LHS
            rhscnt[$1, i] = NF - 2               # How many symbols in this RHS
            for (j = 3; j <= NF; j++)
                rhslist[$1, i, j - 2] = $j
        } else
            print "Illegal production: " $0
    }
}

{
    if ($1 in lhs) {                             # Nonterminal to expand
        gen($1)
        printf("\\n")
    } else {
        print "Unknown nonterminal: " $0
    }
}

function gen(sym, i, j) {                        # Print random phrase derived from sym
    if (sym in lhs) {                            # A nonterminal
        i = int(lhs[sym] * rand()) + 1
        for (j = 1; j <= rhscnt[sym, i]; j++)    # Expand RHS
            gen(rhslist[sym, i, j])
    } else {
        printf("%s ", sym)
    }
}
`}
      />

      <p>
        The program reads the grammar from a file and records the number of
        times each left-hand side occurs, plus the number of right-hand sides it
        has, and the components of each. Thereafter, whenever a nonterminal is
        typed, a random sentence for that nonterminal is generated. Strings
        generated this way are called <strong>derivations</strong>, because each
        is <i>derived</i> from the rules in the grammar. In each step of the
        game, you pick a rule and follow what it tells you to do.
      </p>

      <h2>Teaching a grammar about arithmetic</h2>

      <p>
        Arithmetic with <code>+</code>, <code>-</code>, <code>*</code> and{' '}
        <code>/</code> are a great starting example, because it forces us to
        deal with precedence and associativity. Here is a grammar for it:
      </p>

      <CodeBlock
        language="awk"
        code={`expr   -> term
        | expr + term
        | expr - term

term   -> factor
        | term * factor
        | term / factor

factor -> number
        | ( expr )
`}
      />

      <p>
        This grammar captures not only the form of arithmetic expressions, but
        also the precedence and associativity of the operators, for example{' '}
        <code>expr</code> is sum or difference of <code>term</code>, but{' '}
        <i>term</i> is is made of <i>factors</i>, which assures that
        multiplication and division are dealt with befomre addition and
        subtraction.{' '}
      </p>

      <p>
        To make an infix evaluator we need a parser, the process of parsing is
        opposite to the one that we have seen in sentence generator, but before
        we move to implementation let's introduce some definitions which might
        put me in great jeopardy for, you know, well being boring.
      </p>

      <h3>Two words you'll hear a lot</h3>

      <h4>Precedence</h4>

      <p>
        Precedence determines which operator is evaluated first in an expression
        containing a mixture of different operators, or in other words, we
        evaluate '*' and '/' before '+' and '-'.
      </p>

      <h4>Associativity</h4>

      <p>
        Associativity specifies whether sequences of operators with equal
        precedence group to the left or right, or in other words when an
        operator is left-associative this:
      </p>

      <CodeBlock code={`5 - 3 + 1`} />

      <p>is read as this:</p>

      <CodeBlock code={`(5 - 3) + 1`} />

      <p>
        Great now that we understand boring math definitions lets see how can we
        parse expressions in standard infix notation on this example: 1 + 2 *
        3{' '}
      </p>

      <ParseTree />

      <h2>From grammar to code</h2>

      <p>
        Here is the grammar from above turned into a working calculator in AWK.
        It's a recursive descent parser: one function per nonterminal, and each
        function parses exactly the thing its rule describes.
      </p>

      <Callout type="tip">
        <p>
          <strong>A recursive descent parser</strong> is a literal translation
          of the grammar's rules straight into imperative code. Each rule
          becomes a function, it is called "recursive descent" because it walks
          down the grammar. We also use direction metaphorically, when talking
          about "high" and "low" precedence, but orientation is reversed. In a
          top-down parser you reach the lowest precedence expressions first
          because they may in turn contain subexpressions of higher precedence.
        </p>

        <PrecedenceDiagram />
      </Callout>

      <CodeBlock
        language="awk"
        code={`NF > 0 {
    gsub(/[+\\-*\\/()]/, " & ")
    nf = split($0, op)
    f = 1
    e = expr()

    if (f <= nf)
        printf("error at %s\\n", op[f])
    else
        printf("\\t%.8g\\n", e)
}`}
      />

      <p>
        The <code>gsub</code> puts spaces around every operator and parenthesis
        so that <code>split</code> can cut the line into tokens, stored in{' '}
        <code>op[1]</code>, <code>op[2]</code> and so on. The variable{' '}
        <code>f</code> is our position in that list. If tokens are left over
        after <code>expr()</code> returns, the input wasn't a valid expression.
        Otherwise, we print the result.
      </p>

      <CodeBlock
        language="awk"
        code={`function expr(e) {
    e = term()
    while (op[f] == "+" || op[f] == "-")
        e = op[f++] == "+" ? e + term() : e - term()
    return e
}`}
      />

      <p>
        The rule <code>expr -&gt; expr + term</code> refers to itself on the
        left, and a recursive descent parser can't follow that directly. It
        would call itself forever without consuming a single token. The fix is
        to turn the recursion into a loop: parse one <code>term</code>, then, as
        long as the next token is <code>+</code> or <code>-</code>, consume it
        and parse another. The loop also gives us left associativity for free.
      </p>

      <CodeBlock
        language="awk"
        code={`function term(e) {
    e = factor()
    while (op[f] == "*" || op[f] == "/")
        e = op[f++] == "*" ? e * factor() : e / factor()
    return e
}`}
      />

      <p>
        The same shape, one level down, with <code>*</code> and <code>/</code>{' '}
        and <code>factor</code>. This is where precedence comes from.{' '}
        <code>expr</code> only ever sees whole terms, so multiplication and
        division are always grouped first. There's no precedence table anywhere
        in this program, because the layering of the grammar <i>is</i> the
        table.
      </p>

      <CodeBlock
        language="awk"
        code={`function factor(e) {
    if (op[f] ~ /^[+-]?([0-9]+[.]?[0-9]*|[.][0-9]+)$/) {
        return op[f++]
    } else if (op[f] == "(") {
        f++
        e = expr()
        if (op[f++] != ")")
            printf("error: missing ) at %s\\n", op[f])
        return e
    } else {
        printf("error: expected number or ( at %s\\n", op[f])
    }
}`}
      />

      <p>
        If the current token looks like a number, we return it and move on. If
        it's an opening parenthesis, we skip it, call <code>expr()</code> to
        parse everything inside, and expect a closing parenthesis. That call
        back to <code>expr</code> is the recursion that lets parentheses nest as
        deep as you like, and it carries us from the bottom of the grammar back
        to the top.
      </p>

      <h3>How this works?</h3>

      <p>
        Here is the parser's path for <code>1 + 2 * 3</code>. Indentation shows
        how deep in the grammar we are. Notice that the multiplication finishes
        before the addition does:
      </p>

      <CodeBlock
        code={`expr
  term
    factor            -> 1
  sees +, consumes it
  term
    factor            -> 2
    sees *, consumes it
    factor            -> 3
    term returns 2 * 3 = 6
  expr returns 1 + 6 = 7`}
      />

      <h3>A quick detour: pattern matching in AWK</h3>

      <p>
        The number check in <code>factor</code> uses an AWK regular expression.
        A pattern <code>/r/</code> matches the current input line if the line
        contains at least one substring matched by <code>r</code>. A few
        patterns for numbers:
      </p>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Pattern</th>
            <th>Explanation</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>/^[0-9]+$/</code>
            </td>
            <td>
              Matches any input line that consists of one or more decimal digits
            </td>
          </tr>
          <tr>
            <td>
              <code>/^[0-9][0-9][0-9]$/</code>
            </td>
            <td>Matches exactly three digits</td>
          </tr>
          <tr>
            <td>
              <code>{'/^[0-9]{3}$/'}</code>
            </td>
            <td>
              Also exactly three digits (interval expressions like{' '}
              <code>{'{3}'}</code> aren't supported by every AWK)
            </td>
          </tr>
          <tr>
            <td>
              <code>/^(\+|-)?[0-9]+\.?[0-9]*$/</code>
            </td>
            <td>
              A decimal number with an optional sign and optional fraction
            </td>
          </tr>
          <tr>
            <td>
              <code>/^[+-]?[0-9]+[.]?[0-9]*$/</code>
            </td>
            <td>
              The same thing, with the sign and the dot written as bracket
              expressions
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        A regular expression in slashes can also be the right-hand operand of a
        matching operator, which is handy for testing a single field:
      </p>

      <CodeBlock language="awk" code={`$2 !~ /^[0-9]+$/`} />

      <h2>Your turn</h2>

      <p>The best way to make this stick is to experiment with it:</p>

      <Callout type="tip">
        <p>
          <strong>1. Add exponentiation.</strong> Give <code>^</code> higher
          precedence than <code>*</code>, and make it right-associative, so that{' '}
          <code>2 ^ 3 ^ 2</code> means <code>2 ^ (3 ^ 2)</code>. Hint: add a new
          function between <code>term</code> and <code>factor</code>, and let it
          call itself recursively instead of looping.
        </p>

        <CodeBlock
          language="awk"
          code={`function power(e) {
    e = factor()
    if (op[f] == "^") {
        f++
        e = e ^ power()
    }
    return e
}`}
        />

        <p>
          Then change <code>term</code> to call <code>power()</code> instead of{' '}
          <code>factor()</code>. Notice why a loop gave us left associativity
          and recursion gives us right associativity.
        </p>

        <p>
          <strong>2. Add unary minus.</strong> Make <code>-3 + 4</code> work.
          Where in the grammar does it belong, and why there?
        </p>

        <p>
          <strong>3. Break it on purpose.</strong> Feed the parser{' '}
          <code>(1 + 2</code> and <code>1 + * 2</code> and read the error
          messages. Could you make them better?
        </p>
      </Callout>
    </>
  );
}
