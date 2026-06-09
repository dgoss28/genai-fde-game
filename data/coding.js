const CARDS_CODING = [
  // ===================== PYTHON (idioms & gotchas) =====================
  {
    id: "coding-python-01",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "Which is the idiomatic Python way to check \"the list is empty\"?",
    choices: ["if len(nums) == 0:", "if nums == []:", "if not nums:", "if nums is None:"],
    correct: 2,
    explanation: "Empty containers are falsy, so `if not nums:` is the Pythonic check. `is None` tests for the null value, not emptiness, and `len(...) == 0` is non-idiomatic."
  },
  {
    id: "coding-python-02",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "What does `Counter(\"aabbbc\").most_common(2)` return?",
    choices: ["['b', 'a']", "[('b', 3), ('a', 2)]", "{'b': 3, 'a': 2}", "[('a', 2), ('b', 3)]"],
    correct: 1,
    explanation: "`most_common(k)` returns a list of `(element, count)` tuples ordered by count descending — here `[('b', 3), ('a', 2)]`. Great for top-k frequency problems."
  },
  {
    id: "coding-python-03",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "What is the result of `[[0]*3]*3` when you do `grid[0][0] = 9`?",
    choices: [
      "Only grid[0][0] becomes 9",
      "Every row's first element becomes 9 (rows are aliased)",
      "It raises a TypeError",
      "grid stays all zeros (tuples are immutable)"
    ],
    correct: 1,
    explanation: "`[[0]*3]*3` makes three references to the SAME inner list, so mutating one row mutates all. Build grids with `[[0]*3 for _ in range(3)]`."
  },
  {
    id: "coding-python-05",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "What does `def bad(item, acc=[]): acc.append(item); return acc` do across two calls `bad(1)` then `bad(2)`?",
    choices: [
      "Returns [1] then [2]",
      "Returns [1] then [1, 2] — the default list is shared",
      "Raises on the second call",
      "Returns [1] then [] "
    ],
    correct: 1,
    explanation: "Default args are evaluated ONCE at definition, so the same list persists between calls (returns [1] then [1, 2]). Fix with a `None` sentinel: `acc=None; if acc is None: acc=[]`."
  },
  {
    id: "coding-python-06",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "Which collection gives O(1) `popleft()` for a BFS queue (where `list.pop(0)` is O(n))?",
    choices: ["list", "collections.deque", "collections.OrderedDict", "heapq"],
    correct: 1,
    explanation: "`collections.deque` supports O(1) append/pop on BOTH ends (`append`/`appendleft`/`pop`/`popleft`). Use it for BFS queues and sliding windows; `list.pop(0)` shifts all elements (O(n))."
  },
  {
    id: "coding-python-07",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "`heapq` in Python is which kind of heap, and how do you simulate the other?",
    choices: [
      "Max-heap; negate values for a min-heap",
      "Min-heap; negate values (push -x, pop -val) for a max-heap",
      "Both, controlled by a flag argument",
      "Min-heap; pass reverse=True for max-heap"
    ],
    correct: 1,
    explanation: "`heapq` is a MIN-heap only; `heappop` always returns the smallest. For a max-heap, negate on the way in and out: `heappush(h, -x)`, `biggest = -heappop(h)`."
  },
  {
    id: "coding-python-08",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "On the sorted list `a = [1, 3, 3, 5, 7]`, what does `bisect.bisect_left(a, 3)` return?",
    choices: ["1", "2", "3", "0"],
    correct: 0,
    explanation: "`bisect_left` returns the leftmost insertion point for the value — index 1 here. `bisect_right` (a.k.a. `bisect`) would return 3. Their difference (3 - 1 = 2) is the count of values equal to 3."
  },
  {
    id: "coding-python-09",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "Which set of values is FALSY in Python?",
    choices: [
      "False, None, 0, \"\", [], {}, set(), ()",
      "Only False and None",
      "False, None, 0, and \"0\"",
      "False, None, and any negative number"
    ],
    correct: 0,
    explanation: "Falsy values: False, None, 0, 0.0, empty string, empty list/dict/set/tuple. Note `\"0\"` and negative numbers are truthy. This is why `x or default` is dangerous when 0 or \"\" is a valid value."
  },
  {
    id: "coding-python-10",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "What does `-7 // 2` evaluate to in Python?",
    choices: ["-3", "-4", "-3.5", "3"],
    correct: 1,
    explanation: "`//` floors toward negative infinity, so `-7 // 2 == -4` (not -3). Correspondingly `-7 % 2 == 1`. A classic gotcha for TS devs used to truncation toward zero."
  },
  {
    id: "coding-python-12",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "Which builds an adjacency list most cleanly: `g[node].append(nbr)` without a KeyError on first access?",
    choices: [
      "g = {}",
      "g = defaultdict(list)",
      "g = Counter()",
      "g = OrderedDict()"
    ],
    correct: 1,
    explanation: "`defaultdict(list)` auto-creates an empty list for any missing key, so `g[node].append(nbr)` just works — no setdefault dance. Use `defaultdict(int)` for frequency counts."
  },
  {
    id: "coding-python-13",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "When should you use `is` instead of `==` in Python?",
    choices: [
      "For all comparisons (faster)",
      "Only for None, True, and False (identity, not value)",
      "Only for numbers",
      "For comparing lists element-wise"
    ],
    correct: 1,
    explanation: "`==` compares values; `is` compares identity (same object). Use `is`/`is not` only for None/True/False. Never rely on `is` for numbers or strings — small-int caching makes it deceptively work sometimes."
  },
  {
    id: "coding-python-14",
    domain: "coding",
    topic: "python",
    type: "mcq",
    prompt: "What does `sorted(items, key=lambda x: (-x[1], x[0]))` do?",
    choices: [
      "Sorts by x[1] ascending only",
      "Sorts by x[1] descending, breaking ties by x[0] ascending",
      "Sorts by x[0] then reverses everything",
      "Raises because keys must be single values"
    ],
    correct: 1,
    explanation: "Tuple keys give multi-level sorting; sort is stable. Negating a numeric field flips just that level's direction — here count descending, then name ascending."
  },
  {
    id: "coding-python-16",
    domain: "coding",
    topic: "python",
    type: "recall",
    prompt: "Write the Python comprehension equivalents of TS `.map(x => x*x)` and `.filter(x => x % 2 === 0)` over `nums`.",
    reveal: "map: [x*x for x in nums]\nfilter: [x for x in nums if x % 2 == 0]\n\nBoth in one: [x*x for x in nums if x % 2 == 0]\nDict comp: {x: x*x for x in nums}\nSet comp: {x % 3 for x in nums}",
    explanation: "Comprehensions are the idiomatic replacement for map/filter; the `if` clause filters, the expression on the left transforms."
  },
  {
    id: "coding-python-18",
    domain: "coding",
    topic: "python",
    type: "recall",
    prompt: "Slicing: given `s = [0,1,2,3,4,5]`, give the slice for last two elements, all-but-last, and every other element.",
    reveal: "Last two:      s[-2:]   -> [4, 5]\nAll but last:  s[:-1]   -> [0, 1, 2, 3, 4]\nEvery other:   s[::2]   -> [0, 2, 4]\nReverse copy:  s[::-1]\nShallow copy:  s[:]\n\nForm is seq[start:stop:step], stop exclusive.",
    explanation: "Slicing makes a shallow copy and `stop` is exclusive (like TS .slice). Negative indices count from the end."
  },
  {
    id: "coding-python-19",
    domain: "coding",
    topic: "python",
    type: "recall",
    prompt: "What's the Python equivalent of TS `??` (nullish coalescing), and what's the trap with the shorthand?",
    reveal: "Safe (None-aware):\nval = x if x is not None else default\n\nShorthand (careful!):\nval = x or default\n\nTrap: `or` treats 0, \"\", [], {} as falsy too, so `x or default`\nreplaces a legitimate 0 or empty value with the default.\nUse the explicit `is not None` form when 0/\"\" are valid.",
    explanation: "`x or default` only mirrors `??` when no falsy-but-valid value (0, \"\") can occur."
  },
  {
    id: "coding-python-20",
    domain: "coding",
    topic: "python",
    type: "recall",
    prompt: "Name the four core collections classes and the one-line reason you reach for each.",
    reveal: "Counter      - frequency map; .most_common(k) for top-k\ndefaultdict  - auto-init missing keys (list for adjacency, int for counts)\ndeque        - O(1) push/pop both ends; BFS queue, sliding window\nOrderedDict  - move_to_end + popitem(last=False) for LRU eviction\n\nfrom collections import Counter, defaultdict, deque, OrderedDict",
    explanation: "Regular dict preserves insertion order since 3.7, but OrderedDict's move_to_end/popitem are the LRU workhorses."
  },
  {
    id: "coding-python-21",
    domain: "coding",
    topic: "python",
    type: "recall",
    prompt: "Show how to memoize a recursive function for top-down DP, and the constraint on arguments.",
    reveal: "from functools import cache   # 3.9+, unbounded\n\n@cache\ndef fib(n):\n    if n < 2: return n\n    return fib(n-1) + fib(n-2)\n\n# older name: @lru_cache(maxsize=None)\n\nConstraint: args must be HASHABLE (no lists - pass tuples).\nTurns exponential recursion into linear.",
    explanation: "`@cache`/`@lru_cache` is the easiest top-down DP tool; convert list args to tuples so they can be cache keys."
  },

  // ===================== PATTERNS (DSA when/why/tool/complexity) =====================
  {
    id: "coding-patterns-01",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Arrays & Hashing: when do you reach for it, and what's the Two Sum one-pass idea + complexity?",
    reveal: "WHEN: any time a naive O(n^2) scan does \"find/count/match\" -\na dict/set makes lookups O(1). First move for \"seen X?\",\n\"count of X?\", \"pair summing to target?\".\n\nTwo Sum (one pass):\nseen = {}                      # value -> index\nfor i, x in enumerate(nums):\n    if target - x in seen:\n        return [seen[target - x], i]\n    seen[x] = i\n\nTime O(n), space O(n).",
    explanation: "Store complements as you go so duplicates like [3,3] target 6 still work."
  },
  {
    id: "coding-patterns-02",
    domain: "coding",
    topic: "patterns",
    type: "mcq",
    prompt: "Group Anagrams: what key groups words that are anagrams?",
    choices: [
      "len(word)",
      "The sorted letters, e.g. \"\".join(sorted(w))  (or a 26-count tuple)",
      "hash(word)",
      "word[0]"
    ],
    correct: 1,
    explanation: "Anagrams share their sorted-letter signature, so bucket with `defaultdict(list)` keyed by `\"\".join(sorted(w))`. Time O(n*k log k) for n words of length k."
  },
  {
    id: "coding-patterns-03",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Two pointers vs sliding window: when do you reach for each?",
    reveal: "TWO POINTERS (converging): sorted array or string, looking\nfor a pair/triple meeting a condition; move l/r inward.\n  l, r = 0, len(arr) - 1\n  while l < r: ... l += 1 / r -= 1\n\nSLIDING WINDOW (variable size): contiguous subarray/substring\nmaintaining an invariant; expand right, shrink left when invalid.\n  for right, x in enumerate(arr):\n      add(x)\n      while invalid: remove(arr[left]); left += 1\n      best = max(best, right - left + 1)\n\nBoth are O(n).",
    explanation: "Two pointers exploit sortedness/symmetry; sliding window tracks a contiguous range's validity."
  },
  {
    id: "coding-patterns-05",
    domain: "coding",
    topic: "patterns",
    type: "mcq",
    prompt: "Sliding Window Maximum uses a monotonic deque holding what, and what's the total time?",
    choices: [
      "A deque of values, sorted each step; O(n log n)",
      "A deque of indices kept in decreasing value order; O(n) total",
      "A min-heap of size k; O(n log k)",
      "A Counter of the window; O(nk)"
    ],
    correct: 1,
    explanation: "Keep a deque of INDICES whose values are decreasing; the front is always the window max. Each index is pushed/popped once, so it's O(n) total, space O(k)."
  },
  {
    id: "coding-patterns-06",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Stack/Queue: when do you reach for a stack, and what's the monotonic-stack template (next greater element)?",
    reveal: "WHEN: matching/nesting (brackets), \"most recent unresolved\n thing\" (next-greater / daily temperatures), or LIFO/FIFO order.\nlist = stack (append/pop); deque = queue.\n\nMonotonic stack (next greater):\nstack = []                 # indices with unresolved answers\nfor i, x in enumerate(arr):\n    while stack and arr[stack[-1]] < x:\n        j = stack.pop()\n        result[j] = i - j  # resolve j: x is its next greater\n    stack.append(i)\n\nEach index pushed/popped once -> O(n).",
    explanation: "A monotonic stack resolves each pending index exactly when its answer arrives, giving O(n)."
  },
  {
    id: "coding-patterns-07",
    domain: "coding",
    topic: "patterns",
    type: "mcq",
    prompt: "Valid Parentheses: what is the correct check after scanning all of `s`?",
    choices: [
      "return True always",
      "return not stack  (every open must have been closed)",
      "return len(stack) == len(s)",
      "return stack[-1] is None"
    ],
    correct: 1,
    explanation: "Push opens; on a close, the popped top must be its matching open. At the end the stack must be empty (`not stack`) — leftover opens mean unbalanced. O(n) time and space."
  },
  {
    id: "coding-patterns-08",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Binary Search: name the two distinct situations that signal it, and give the inclusive-bounds template.",
    reveal: "WHEN: (1) a sorted array, OR (2) a monotonic predicate over a\nnumeric range -> \"smallest/largest value for which a check passes\"\n(binary search on the ANSWER, e.g. Koko Eating Bananas).\n\nlo, hi = 0, len(arr) - 1     # inclusive\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if arr[mid] == target: return mid\n    elif arr[mid] < target: lo = mid + 1\n    else: hi = mid - 1\nreturn -1\n\nO(log n) time, O(1) space.",
    explanation: "Binary-search-on-the-answer is the senior signal: recognize a monotonic feasibility check over a numeric range."
  },
  {
    id: "coding-patterns-10",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Koko Eating Bananas: why is this binary search, and what are the search bounds and complexity?",
    reveal: "It's binary-search-on-the-answer: hours(k) is monotonically\nDECREASING in eating speed k, so find the smallest k that fits in h.\n\ndef hours(k): return sum(math.ceil(p / k) for p in piles)\nlo, hi = 1, max(piles)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if hours(mid) <= h: hi = mid      # works, try slower\n    else: lo = mid + 1                # too slow, speed up\nreturn lo\n\nTime O(n log(max pile)), space O(1).",
    explanation: "The feasibility predicate hours(k) <= h is monotonic, the hallmark of binary search on the answer."
  },
  {
    id: "coding-patterns-11",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Linked List: what two idioms simplify almost every linked-list problem? Sketch in-place reversal.",
    reveal: "Idioms: (1) DUMMY HEAD to avoid special-casing the first node,\n(2) FAST/SLOW pointers for cycles and midpoints.\n\nReverse in place:\nprev, cur = None, head\nwhile cur:\n    cur.next, prev, cur = prev, cur, cur.next   # flip, advance\nreturn prev\n\nTime O(n), space O(1).",
    explanation: "Reach for linked lists for explicit pointer manipulation, in-place reversal, and cycle detection."
  },
  {
    id: "coding-patterns-12",
    domain: "coding",
    topic: "patterns",
    type: "mcq",
    prompt: "Detect Cycle (Floyd's): how do the pointers move and what proves a cycle?",
    choices: [
      "Both move +1; cycle if they ever differ",
      "slow += 1, fast += 2; a cycle exists iff they collide (slow is fast)",
      "Use a visited set; O(n) extra space is required",
      "fast += 1, slow += 2; cycle if fast reaches None"
    ],
    correct: 1,
    explanation: "Slow advances one node, fast two; in a cycle the fast pointer laps the slow one and they meet. O(n) time, O(1) space — no visited set needed."
  },
  {
    id: "coding-patterns-13",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "LRU Cache: which structure gives O(1) get/put, and which two methods implement use + eviction?",
    reveal: "Use collections.OrderedDict.\n\nget(key):  if absent return -1; else\n           self.cache.move_to_end(key)   # mark most-recently-used\n           return value\nput(key, v): if present move_to_end; set value;\n           if len > capacity:\n               self.cache.popitem(last=False)  # evict oldest (LRU)\n\nget/put O(1), space O(capacity).",
    explanation: "move_to_end marks recency; popitem(last=False) evicts the least-recently-used (front) entry."
  },
  {
    id: "coding-patterns-14",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Trees: when DFS vs BFS, and give the recursive DFS and BFS-queue templates.",
    reveal: "DFS (recursion/stack): path/depth/structure problems.\ndef dfs(node):\n    if not node: return base\n    left, right = dfs(node.left), dfs(node.right)\n    return combine(node.val, left, right)\n\nBFS (deque): level-order, shortest path in unweighted.\nq = deque([root])\nwhile q:\n    node = q.popleft()\n    for child in (node.left, node.right):\n        if child: q.append(child)\n\nDFS space O(h) recursion; BFS space O(width).",
    explanation: "DFS for depth/structure, BFS for level-order and shortest unweighted path."
  },
  {
    id: "coding-patterns-16",
    domain: "coding",
    topic: "patterns",
    type: "mcq",
    prompt: "Validate BST: what's the robust approach (and the common bug it avoids)?",
    choices: [
      "Compare each node only to its parent",
      "DFS carrying an allowed (low, high) open interval, tightened on each recursion",
      "Check that an in-order traversal is non-decreasing only",
      "Count nodes and verify it equals 2^h - 1"
    ],
    correct: 1,
    explanation: "Pass an open (low, high) interval down (init float('-inf'), float('inf')); each node must satisfy low < val < high. Comparing only to the parent misses a right-descendant smaller than an ancestor."
  },
  {
    id: "coding-patterns-17",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Heaps/Intervals: when do you reach for a heap, and how do you find the Kth largest element?",
    reveal: "WHEN: k-th / top-k / running median (heap), or scheduling/\noverlap on [start, end] ranges.\n\nKth largest - keep a MIN-heap of size k; the root is the answer:\nheap = nums[:k]; heapq.heapify(heap)\nfor x in nums[k:]:\n    if x > heap[0]:\n        heapq.heapreplace(heap, x)   # pop min, push x in one op\nreturn heap[0]\n# or simply: heapq.nlargest(k, nums)[-1]\n\nTime O(n log k), space O(k).",
    explanation: "A size-k min-heap keeps exactly the k largest seen; its root is the kth largest."
  },
  {
    id: "coding-patterns-18",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Merge Intervals: what's the first step and the merge condition? Give complexity.",
    reveal: "Sort by start, then sweep:\nintervals.sort(key=lambda x: x[0])\nmerged = []\nfor start, end in intervals:\n    if merged and start <= merged[-1][1]:      # overlap (touching merges)\n        merged[-1][1] = max(merged[-1][1], end)\n    else:\n        merged.append([start, end])\nreturn merged\n\nTime O(n log n) (the sort), space O(n).",
    explanation: "Sorting by start lets a single left-to-right sweep extend or open intervals; `<=` merges touching ones."
  },
  {
    id: "coding-patterns-19",
    domain: "coding",
    topic: "patterns",
    type: "mcq",
    prompt: "Meeting Rooms II (min rooms): what does a min-heap of end times give you?",
    choices: [
      "The total number of meetings",
      "After sorting by start, the heap size at any point = rooms in use; its max is the answer",
      "The longest meeting duration",
      "It sorts meetings in O(n) time"
    ],
    correct: 1,
    explanation: "Sort by start; for each meeting, if the earliest end (`ends[0]`) is free reuse it (heapreplace), else push a new room. The heap's size is concurrent rooms; final size is the minimum needed. O(n log n)."
  },
  {
    id: "coding-patterns-20",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Backtracking: what signals it, and what's the choose/recurse/un-choose template?",
    reveal: "WHEN: \"find ALL\" / \"generate every\" combinations, permutations,\nsubsets, or constrained search (incl. grid path search).\n\ndef backtrack(path, choices):\n    if is_complete(path):\n        result.append(path[:])     # COPY - path is mutated in place\n        return\n    for choice in choices:\n        path.append(choice)        # choose\n        backtrack(path, next_choices)\n        path.pop()                 # un-choose (the backtrack)\n\nSubsets/perms are O(n * 2^n) / O(n * n!).",
    explanation: "Append a copy of path at completion; the pop() restores state so siblings explore cleanly."
  },
  {
    id: "coding-patterns-21",
    domain: "coding",
    topic: "patterns",
    type: "mcq",
    prompt: "In Combination Sum (candidates reusable) vs Subsets (no reuse), what differs in the recursive call?",
    choices: [
      "Combination Sum recurses with start = i (reuse allowed); Subsets recurses with start = i + 1 (no reuse)",
      "They are identical",
      "Subsets uses a heap, Combination Sum uses a stack",
      "Combination Sum can't use backtracking"
    ],
    correct: 0,
    explanation: "Passing `i` lets the same candidate be reused (Combination Sum); passing `i + 1` moves past it to avoid reuse and duplicates (Subsets). Same template, one index difference."
  },
  {
    id: "coding-patterns-23",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Graphs: BFS vs DFS vs topo sort — which for which? Show building an adjacency list.",
    reveal: "BFS  -> unweighted shortest path / level distance.\nDFS  -> connectivity, cycle detection, flood fill.\nTopo sort -> ordering with prerequisites/dependencies.\n\nfrom collections import defaultdict\nadj = defaultdict(list)\nfor u, v in edges:\n    adj[u].append(v)        # also adj[v].append(u) if undirected\n\nGrids: each cell is a node; neighbors are the 4 directions.",
    explanation: "Recognize grids, dependencies, and connectivity as graph problems and map to BFS/DFS/topo."
  },
  {
    id: "coding-patterns-25",
    domain: "coding",
    topic: "patterns",
    type: "mcq",
    prompt: "Course Schedule via Kahn's topological sort: what condition means \"no cycle, all courses finishable\"?",
    choices: [
      "The queue is never empty",
      "The number of nodes popped (taken) equals num_courses",
      "Every node has indegree 0 at the start",
      "The adjacency list is empty at the end"
    ],
    correct: 1,
    explanation: "Kahn's BFS repeatedly removes indegree-0 nodes, decrementing neighbors. If `taken == num_courses` every node was orderable (acyclic); a cycle leaves some nodes stuck with nonzero indegree. O(V+E)."
  },
  {
    id: "coding-patterns-27",
    domain: "coding",
    topic: "patterns",
    type: "recall",
    prompt: "Dynamic Programming: what signals it, and what three things must you define before coding?",
    reveal: "SIGNALS: optimal value / count of ways, with overlapping\nsubproblems + optimal substructure - \"min/max cost\",\n\"number of ways\", \"can you reach\".\n\nDefine: (1) the STATE, (2) the RECURRENCE, (3) the BASE CASE.\nThen either memoize top-down (@cache) or fill a table bottom-up.\n\nTop-down:\n@cache\ndef solve(i):\n    if base: return base_value\n    return best(solve(i-1), solve(i-2), ...)",
    explanation: "Naming state/recurrence/base case out loud is the structured way into any DP problem."
  },
  {
    id: "coding-patterns-28",
    domain: "coding",
    topic: "patterns",
    type: "mcq",
    prompt: "House Robber (max sum of non-adjacent values) — what's the O(1)-space rolling recurrence?",
    choices: [
      "cur = cur + prev for each x",
      "prev, cur = cur, max(cur, prev + x)  for each x; return cur",
      "cur = max(nums); return cur",
      "dp[i] = dp[i-1] + dp[i-2]"
    ],
    correct: 1,
    explanation: "At each house choose rob (prev + x) or skip (cur). Rolling two variables gives O(n) time, O(1) space. Climbing Stairs uses the same two-variable roll (a, b = b, a + b)."
  },

  // ===================== METHOD (running the interview out loud) =====================
  {
    id: "coding-method-01",
    domain: "coding",
    topic: "method",
    type: "recall",
    prompt: "State the one-liner that captures the whole 60-minute interview method.",
    reveal: "Clarify -> example -> brute force (state O) -> optimize\n(name the pattern) -> code (narrate invariants) -> trace + edges\n-> state time & space.\n\nRough budget: 5 clarify / 5 design / 5 confirm-plan /\n25-30 code / 10 test.",
    explanation: "A working brute force you explained well beats a buggy optimal coded in silence."
  },
  {
    id: "coding-method-02",
    domain: "coding",
    topic: "method",
    type: "mcq",
    prompt: "Before writing any code, what should you do FIRST?",
    choices: [
      "Start coding the brute force immediately to save time",
      "Clarify: restate the problem and ask about input ranges, duplicates, empty input, mutation allowed, return value",
      "Write the optimal solution from memory",
      "Ask the interviewer for the answer"
    ],
    correct: 1,
    explanation: "Clarify first: restate in your own words and ask about types/ranges, sorted-or-not, duplicates, negatives, empty input, in-place vs return, and ties. Catches misunderstandings before they cost code."
  },
  {
    id: "coding-method-03",
    domain: "coding",
    topic: "method",
    type: "recall",
    prompt: "Why state the brute force out loud even when you won't write it?",
    reveal: "Saying \"the naive approach is nested loops, O(n^2); I think we\ncan do better\" shows you know the baseline AND proves the\noptimization matters. Then name the bottleneck and the pattern\nthat removes it: \"the inner loop is a lookup - a hash set makes\nthat O(1), so overall O(n).\" Get a nod before coding:\n\"Does that approach sound good?\"",
    explanation: "Establishing the baseline and getting buy-in before coding reads as senior signal."
  },
  {
    id: "coding-method-04",
    domain: "coding",
    topic: "method",
    type: "mcq",
    prompt: "Since you can't run the code, how do you test it?",
    choices: [
      "Submit and hope it passes",
      "Be the interpreter: trace the code line by line on the example watching variable values, then walk the edge cases",
      "Ask the interviewer to run it",
      "Skip testing to save time"
    ],
    correct: 1,
    explanation: "Be the interpreter — trace variable values through your example, then run the edge cases from clarification. Finding and fixing your own bug out loud scores well."
  },
  {
    id: "coding-method-05",
    domain: "coding",
    topic: "method",
    type: "recall",
    prompt: "When you're stuck, what are the moves (other than going silent)?",
    reveal: "1. Say what you know and what's blocking you - silence is the\n   only real failure.\n2. Go back to a concrete example; find the pattern by hand.\n3. Lower the bar: get the brute force working, then optimize.\n4. Run the pattern catalog: lookup(hash)? ordered range\n   (two pointers/binary search)? recent-unresolved(stack)?\n   shortest path(BFS)? all-combos(backtracking)? optimal(DP)?\n5. Take the hint - interviewers nudge on purpose.\n6. Manage time: ship brute force, state the better idea, test.",
    explanation: "Narrating your blockage invites a hint; a correct slow answer is partial credit plus momentum."
  },
  {
    id: "coding-method-07",
    domain: "coding",
    topic: "method",
    type: "recall",
    prompt: "Run the mental edge-case checklist: list the categories you should always probe.",
    reveal: "Empty ([], \"\", None, empty grid/tree); single element; two\nelements (smallest pairwise case); duplicates; negatives & zero\n(sums/products, // and %); all-same / sorted / reverse-sorted;\ntarget absent (-1 / None / []); off-by-one at boundaries;\nNone vs 0/\"\" falsy traps (use `is None`); very large input\n(does complexity hold?); mutation/aliasing of input;\ncycles in linked lists/graphs (infinite loop?).\nOverflow: N/A in Python - ints are arbitrary precision.",
    explanation: "Mentioning that Python has no integer overflow (arbitrary-precision ints) is a cheap, accurate point to make."
  },
  {
    id: "coding-method-08",
    domain: "coding",
    topic: "method",
    type: "recall",
    prompt: "GenAI-flavored prompts: map a 'rate limiter (N requests per T-second sliding window per user)' and 'top-k word frequency' to their classic patterns.",
    reveal: "Rate limiter -> deque of timestamps per user key; evict expired\nfrom the left (sliding window); or token-bucket.\n\nTop-k word frequency -> string methods to tokenize (lowercase,\nstrip punctuation) + Counter; return counts.most_common(k).\n\nOthers: LRU cache -> OrderedDict; merge k sorted streams ->\nheapq.merge / size-k heap; RAG chunking -> sliding window\nwith stride. Naming the underlying pattern is senior signal.",
    explanation: "The AI wrapper is cosmetic; recognize and name the standard DSA pattern underneath."
  }
];
