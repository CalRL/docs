---
title: Using legacy files
---
# Using Legacy Files

If converting the files does not work, you can still use the legacy format.

## Steps

For this example, we will use socials as an example.

We will create a file named legacysocials.yml in Hubbly/menus

At the top of our file, we want to add these lines:

```
legacy:
  type: "socials" 
```

You want to set the "type" field to "socials" if you're using socials, or "selector" if you're using the selector.

Once this is done, save the file

You can now open this menu using the MENU action, by adding this to your item:

```
[MENU] <filename>
```

Please contact me on discord if you've had to do this, or if this doesn't work.